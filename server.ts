import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import path from 'path';

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-dev';

// Setup Database
const db = new Database('portfolio.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password_hash TEXT
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    problem TEXT,
    solution TEXT,
    results TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    slug TEXT UNIQUE,
    content TEXT,
    published_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed Admin User
const adminExists = db.prepare('SELECT id FROM users WHERE username = ?').get('admin');
if (!adminExists) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)').run('admin', hash);
}

// Seed Initial Projects
const projectsCount = db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number };
if (projectsCount.count === 0) {
  const insertProject = db.prepare('INSERT INTO projects (title, problem, solution, results, image_url) VALUES (?, ?, ?, ?, ?)');
  insertProject.run(
    'Airtel "Autotest" Project',
    'Manual testing of telecom billing systems was taking 40+ hours per release cycle, causing deployment delays and human errors.',
    'Implemented a fully automated testing pipeline using n8n and Selenium, integrating directly with their CI/CD process.',
    'Reduced testing time by 85% (down to 6 hours), caught 30% more edge-case bugs before production, and enabled daily deployments.',
    'https://picsum.photos/seed/airtel/800/600?blur=2'
  );
  insertProject.run(
    'FinTech API Automation',
    'A startup needed to verify 500+ API endpoints for their new payment gateway under heavy load.',
    'Developed a robust API testing framework using Postman, Newman, and custom Python scripts for load testing.',
    'Identified 12 critical security vulnerabilities and optimized response times by 40% before the public launch.',
    'https://picsum.photos/seed/fintech/800/600?blur=2'
  );
}

// Seed Initial Posts
const postsCount = db.prepare('SELECT COUNT(*) as count FROM posts').get() as { count: number };
if (postsCount.count === 0) {
  const insertPost = db.prepare('INSERT INTO posts (title, slug, content) VALUES (?, ?, ?)');
  insertPost.run(
    'The Future of QA: Machine Learning in Test Automation',
    'machine-learning-in-qa',
    'As applications grow more complex, traditional rule-based testing is reaching its limits. Machine learning is stepping in to predict failure points, auto-heal flaky tests, and generate test cases based on user behavior analytics. In this post, we explore how QA teams can start integrating ML into their workflows today.'
  );
  insertPost.run(
    'Why n8n is a Game Changer for QA Workflows',
    'n8n-for-qa',
    'n8n allows QA engineers to build complex automation workflows without writing thousands of lines of boilerplate code. From triggering test suites on specific Slack messages to automatically creating Jira tickets with full error logs when a test fails, n8n connects the entire QA ecosystem.'
  );
}

app.use(express.json());
app.use(cookieParser());

// Auth Middleware
const authenticate = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// --- API Routes ---

// Auth
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username) as any;
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1d' });
  res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' });
  res.json({ message: 'Logged in successfully' });
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
});

app.get('/api/auth/me', authenticate, (req, res) => {
  res.json({ user: 'admin' });
});

// Projects
app.get('/api/projects', (req, res) => {
  const projects = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all();
  res.json(projects);
});

app.post('/api/projects', authenticate, (req, res) => {
  const { title, problem, solution, results, image_url } = req.body;
  const stmt = db.prepare('INSERT INTO projects (title, problem, solution, results, image_url) VALUES (?, ?, ?, ?, ?)');
  const info = stmt.run(title, problem, solution, results, image_url);
  res.json({ id: info.lastInsertRowid });
});

app.delete('/api/projects/:id', authenticate, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Posts
app.get('/api/posts', (req, res) => {
  const posts = db.prepare('SELECT * FROM posts ORDER BY published_at DESC').all();
  res.json(posts);
});

app.post('/api/posts', authenticate, (req, res) => {
  const { title, slug, content } = req.body;
  const stmt = db.prepare('INSERT INTO posts (title, slug, content) VALUES (?, ?, ?)');
  try {
    const info = stmt.run(title, slug, content);
    res.json({ id: info.lastInsertRowid });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/posts/:id', authenticate, (req, res) => {
  db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Leads
app.post('/api/leads', (req, res) => {
  const { name, email, message } = req.body;
  const stmt = db.prepare('INSERT INTO leads (name, email, message) VALUES (?, ?, ?)');
  stmt.run(name, email, message);
  res.json({ success: true });
});

app.get('/api/leads', authenticate, (req, res) => {
  const leads = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();
  res.json(leads);
});

// --- Vite Integration ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
