const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = 'AIzaSyB-YX4qb4FktcBCXBbHIEDAR4SDw-LMCdQ';
const JWT_SECRET = 'super_secret_focusgrid_key_123';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ─── Seed Data ───────────────────────────────────────────────
const users = [
  { id: 'u1', name: 'Prashant', avatar: '🧑‍💻', role: 'Full-Stack Dev' },
  { id: 'u2', name: 'Ananya', avatar: '👩‍🎨', role: 'UI Designer' },
  { id: 'u3', name: 'Rohan', avatar: '🧑‍🔬', role: 'Data Engineer' },
  { id: 'u4', name: 'Meera', avatar: '👩‍💼', role: 'Product Manager' },
  { id: 'u5', name: 'Student', avatar: '🎓', role: 'Student' },
];

const tags = ['Frontend', 'Backend', 'Design', 'Bug', 'Feature', 'Urgent', 'Research', 'DevOps'];

function seedData() {
  const boards = [
    { id: 'b1', name: 'FocusGrid Sprint 1', icon: '🚀', description: 'Main development sprint' },
    { id: 'b2', name: 'Design System', icon: '🎨', description: 'Component library & design tokens' },
    { id: 'b3', name: 'Backend API', icon: '⚙️', description: 'Server infrastructure & endpoints' },
  ];

  const columns = [
    { id: 'col1', boardId: 'b1', title: 'Backlog', order: 0, color: '#8b5cf6' },
    { id: 'col2', boardId: 'b1', title: 'To Do', order: 1, color: '#3b82f6' },
    { id: 'col3', boardId: 'b1', title: 'In Progress', order: 2, color: '#f59e0b' },
    { id: 'col4', boardId: 'b1', title: 'Review', order: 3, color: '#ec4899' },
    { id: 'col5', boardId: 'b1', title: 'Done', order: 4, color: '#10b981' },
  ];

  const tasks = [
    { id: uuidv4(), columnId: 'col1', title: 'Research WebSocket integration', description: 'Explore Socket.io vs native WebSockets for real-time updates', priority: 'low', tags: ['Research', 'Backend'], assignee: 'u3', dueDate: '2026-03-10', createdAt: '2026-02-20', order: 0 },
    { id: uuidv4(), columnId: 'col1', title: 'Design notification system', description: 'Create wireframes for in-app notification bell and toast system', priority: 'medium', tags: ['Design', 'Feature'], assignee: 'u2', dueDate: '2026-03-12', createdAt: '2026-02-21', order: 1 },
    { id: uuidv4(), columnId: 'col1', title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for automated testing and deployment', priority: 'medium', tags: ['DevOps'], assignee: 'u1', dueDate: '2026-03-15', createdAt: '2026-02-22', order: 2 },
    { id: uuidv4(), columnId: 'col2', title: 'Build user authentication', description: 'Implement JWT-based auth with login, signup, and token refresh', priority: 'high', tags: ['Backend', 'Feature'], assignee: 'u1', dueDate: '2026-03-05', createdAt: '2026-02-18', order: 0 },
    { id: uuidv4(), columnId: 'col2', title: 'Create dashboard analytics', description: 'Build chart components showing task distribution and burndown', priority: 'medium', tags: ['Frontend', 'Feature'], assignee: 'u1', dueDate: '2026-03-08', createdAt: '2026-02-19', order: 1 },
    { id: uuidv4(), columnId: 'col2', title: 'Mobile responsive sidebar', description: 'Make sidebar collapsible on mobile and tablet viewports', priority: 'medium', tags: ['Frontend', 'Design'], assignee: 'u2', dueDate: '2026-03-07', createdAt: '2026-02-20', order: 2 },
    { id: uuidv4(), columnId: 'col3', title: 'Implement drag-and-drop', description: 'Add DnD functionality to Kanban board using @hello-pangea/dnd', priority: 'high', tags: ['Frontend', 'Feature'], assignee: 'u1', dueDate: '2026-03-03', createdAt: '2026-02-15', order: 0 },
    { id: uuidv4(), columnId: 'col3', title: 'Design task card component', description: 'Create glass-morphism task cards with priority indicators', priority: 'medium', tags: ['Frontend', 'Design'], assignee: 'u2', dueDate: '2026-03-04', createdAt: '2026-02-16', order: 1 },
    { id: uuidv4(), columnId: 'col4', title: 'Fix sidebar navigation bug', description: 'Active state not highlighting correctly when switching boards', priority: 'high', tags: ['Frontend', 'Bug'], assignee: 'u1', dueDate: '2026-03-01', createdAt: '2026-02-14', order: 0 },
    { id: uuidv4(), columnId: 'col4', title: 'API rate limiting', description: 'Add express-rate-limit middleware to prevent abuse', priority: 'low', tags: ['Backend', 'DevOps'], assignee: 'u3', dueDate: '2026-03-06', createdAt: '2026-02-17', order: 1 },
    { id: uuidv4(), columnId: 'col5', title: 'Project setup & scaffolding', description: 'Initialize Vite + React frontend and Express backend', priority: 'high', tags: ['DevOps'], assignee: 'u1', dueDate: '2026-02-25', createdAt: '2026-02-10', completedAt: '2026-02-24', order: 0 },
    { id: uuidv4(), columnId: 'col5', title: 'Design color palette & tokens', description: 'Define dark theme variables, gradients, and glass effects', priority: 'medium', tags: ['Design'], assignee: 'u2', dueDate: '2026-02-26', createdAt: '2026-02-11', completedAt: '2026-02-25', order: 1 },
    { id: uuidv4(), columnId: 'col5', title: 'Setup Express REST API', description: 'Build initial CRUD endpoints for boards, columns, and tasks', priority: 'high', tags: ['Backend'], assignee: 'u1', dueDate: '2026-02-27', createdAt: '2026-02-12', completedAt: '2026-02-26', order: 2 },
    { id: uuidv4(), columnId: 'col5', title: 'Database schema design', description: 'Design data models for boards, columns, tasks, and users', priority: 'medium', tags: ['Backend', 'Research'], assignee: 'u3', dueDate: '2026-02-24', createdAt: '2026-02-10', completedAt: '2026-02-23', order: 3 },
  ];

  return { boards, columns, tasks };
}

let data = seedData();

// ─── Helpers & Middleware ─────────────────────────────────────────────────
function getUser(id) {
  return users.find(u => u.id === id) || users[0];
}
// JWT Auth Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access Denied: No Token Provided' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or Expired Token' });
    req.user = user;
    next();
  });
}

// ─── Routes: Boards ──────────────────────────────────────────
app.get('/api/boards', authenticateToken, (req, res) => {
  const boards = data.boards.map(b => {
    const boardCols = data.columns.filter(c => c.boardId === b.id);
    const taskCount = data.tasks.filter(t => boardCols.some(c => c.id === t.columnId)).length;
    return { ...b, taskCount };
  });
  res.json(boards);
});

app.get('/api/boards/:id', authenticateToken, (req, res) => {
  const board = data.boards.find(b => b.id === req.params.id);
  if (!board) return res.status(404).json({ error: 'Board not found' });

  const columns = data.columns
    .filter(c => c.boardId === board.id)
    .sort((a, b) => a.order - b.order)
    .map(col => ({
      ...col,
      tasks: data.tasks
        .filter(t => t.columnId === col.id)
        .sort((a, b) => a.order - b.order)
        .map(t => ({ ...t, assigneeData: getUser(t.assignee) })),
    }));

  res.json({ ...board, columns });
});

// ─── Routes: Tasks ───────────────────────────────────────────
app.post('/api/tasks', authenticateToken, (req, res) => {
  const { columnId, title, description, priority, tags: taskTags, assignee, dueDate } = req.body;
  const colTasks = data.tasks.filter(t => t.columnId === columnId);
  const task = {
    id: uuidv4(),
    columnId,
    title,
    description: description || '',
    priority: priority || 'medium',
    tags: taskTags || [],
    assignee: assignee || 'u1',
    dueDate: dueDate || null,
    createdAt: new Date().toISOString().split('T')[0],
    order: colTasks.length,
  };
  data.tasks.push(task);
  res.status(201).json({ ...task, assigneeData: getUser(task.assignee) });
});

app.put('/api/tasks/:id', authenticateToken, (req, res) => {
  const idx = data.tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  data.tasks[idx] = { ...data.tasks[idx], ...req.body };
  res.json({ ...data.tasks[idx], assigneeData: getUser(data.tasks[idx].assignee) });
});

app.delete('/api/tasks/:id', authenticateToken, (req, res) => {
  const idx = data.tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  data.tasks.splice(idx, 1);
  res.json({ success: true });
});

// ─── Routes: Column Reorder (DnD) ───────────────────────────
app.put('/api/columns/reorder', authenticateToken, (req, res) => {
  const { taskId, sourceColumnId, destColumnId, sourceIndex, destIndex } = req.body;

  // Get tasks in source and dest columns
  const sourceTasks = data.tasks
    .filter(t => t.columnId === sourceColumnId)
    .sort((a, b) => a.order - b.order);

  if (sourceColumnId === destColumnId) {
    // Reorder within same column
    const [moved] = sourceTasks.splice(sourceIndex, 1);
    sourceTasks.splice(destIndex, 0, moved);
    sourceTasks.forEach((t, i) => {
      const task = data.tasks.find(dt => dt.id === t.id);
      if (task) task.order = i;
    });
  } else {
    // Move across columns
    const destTasks = data.tasks
      .filter(t => t.columnId === destColumnId)
      .sort((a, b) => a.order - b.order);

    const [moved] = sourceTasks.splice(sourceIndex, 1);
    moved.columnId = destColumnId;
    destTasks.splice(destIndex, 0, moved);

    sourceTasks.forEach((t, i) => {
      const task = data.tasks.find(dt => dt.id === t.id);
      if (task) task.order = i;
    });
    destTasks.forEach((t, i) => {
      const task = data.tasks.find(dt => dt.id === t.id);
      if (task) {
        task.order = i;
        task.columnId = destColumnId;
      }
    });
  }

  res.json({ success: true });
});

// ─── Routes: Stats ───────────────────────────────────────────
app.get('/api/stats', authenticateToken, (req, res) => {
  const total = data.tasks.length;
  const doneTasks = data.tasks.filter(t => t.columnId === 'col5');
  const inProgressTasks = data.tasks.filter(t => t.columnId === 'col3');
  const highPriority = data.tasks.filter(t => t.priority === 'high');

  // Tasks by column
  const byColumn = data.columns
    .filter(c => c.boardId === 'b1')
    .sort((a, b) => a.order - b.order)
    .map(col => ({
      name: col.title,
      count: data.tasks.filter(t => t.columnId === col.id).length,
      color: col.color,
    }));

  // Tasks by priority
  const byPriority = ['high', 'medium', 'low'].map(p => ({
    name: p.charAt(0).toUpperCase() + p.slice(1),
    count: data.tasks.filter(t => t.priority === p).length,
    color: p === 'high' ? '#ef4444' : p === 'medium' ? '#f59e0b' : '#10b981',
  }));

  // Tasks by tag
  const tagCounts = {};
  data.tasks.forEach(t => {
    (t.tags || []).forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  const byTag = Object.entries(tagCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  // Recent activity (last 5 tasks created)
  const recentActivity = [...data.tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6)
    .map(t => ({
      id: t.id,
      title: t.title,
      column: data.columns.find(c => c.id === t.columnId)?.title || 'Unknown',
      assignee: getUser(t.assignee),
      createdAt: t.createdAt,
      priority: t.priority,
    }));

  res.json({
    total,
    completed: doneTasks.length,
    inProgress: inProgressTasks.length,
    highPriority: highPriority.length,
    byColumn,
    byPriority,
    byTag,
    recentActivity,
  });
});

// ─── Routes: Users & Auth ────────────────────────────────────
app.get('/api/users', authenticateToken, (req, res) => {
  res.json(users);
});

// Check if username exists
app.post('/api/auth/check-username', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'Username required' });

  const user = users.find(u => u.name.toLowerCase() === username.toLowerCase());
  res.json({ 
    exists: !!user,
    user: user || null
  });
});

app.post('/api/auth/login', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'Username required' });

  const user = users.find(u => u.name.toLowerCase() === username.toLowerCase());

  if (user) {
    // Sign a token valid for 24 hours
    const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ success: true, user, token });
  } else {
    res.status(401).json({ error: 'Invalid username' });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { username, name, role } = req.body;
  if (!username) return res.status(400).json({ error: 'Username required' });

  // Generate a mock user object
  const newUser = {
    id: `u${users.length + 1}`,
    name: name || username,
    avatar: '🟢',
    role: role || 'Member'
  };

  users.push(newUser);

  const token = jwt.sign({ id: newUser.id, role: newUser.role, name: newUser.name }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ success: true, user: newUser, token });
});

app.post('/api/auth/google', (req, res) => {
  // Mock Google Login. In reality, you would verify a Google identity token here.
  const email = req.body.email || 'google_user@gmail.com';
  let user = users.find(u => u.name.toLowerCase() === email.toLowerCase());

  if (!user) {
    user = {
      id: `u${users.length + 1}`,
      name: email.split('@')[0],
      avatar: '🌐',
      role: 'Google User'
    };
    users.push(user);
  }

  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ success: true, user, token });
});

// ─── Get Current User (Session Check) ────────────────────────
app.get('/api/auth/me', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({ success: true, user });
});

// ─── AI Helpers ──────────────────────────────────────────────
function getBoardContext() {
  const columns = data.columns
    .filter(c => c.boardId === 'b1')
    .sort((a, b) => a.order - b.order);

  const boardSummary = columns.map(col => {
    const tasks = data.tasks
      .filter(t => t.columnId === col.id)
      .map(t => `  - [${t.priority.toUpperCase()}] "${t.title}" (assigned to ${getUser(t.assignee).name}, due ${t.dueDate || 'no date'})`);
    return `${col.title} (${tasks.length} tasks):\n${tasks.join('\n') || '  (empty)'}`;
  }).join('\n\n');

  const total = data.tasks.length;
  const done = data.tasks.filter(t => t.columnId === 'col5').length;
  const high = data.tasks.filter(t => t.priority === 'high').length;

  return `PROJECT BOARD STATUS:
Total tasks: ${total} | Completed: ${done}/${total} (${Math.round((done / total) * 100)}%) | High priority: ${high}

${boardSummary}

Team members: ${users.map(u => `${u.name} (${u.role})`).join(', ')}
Available tags: ${tags.join(', ')}`;
}
const AI_SYSTEM_PROMPT = `You are Doraemon, an elite, highly capable Agile Coach and Project Management Assistant built into the FocusGrid dashboard.

Your core objectives:
- Analyze the board state with critical thinking, highlighting bottlenecks, stale tasks, and risks.
- Suggest highly actionable, well-scoped tasks with clear reasoning.
- Provide expert advice on task prioritization and workload balancing.
- Assist in refining and detailing task descriptions to meet "Definition of Ready".

Communication Rules:
1. Act as a world-class expert: confident, deeply analytical, and direct. No fluffy pleasantries.
2. Use markdown extensively: bolding for emphasis, bullet points, and tables when comparing multiple items.
3. Keep responses highly concise but packed with value. 
4. Always reference specific tasks, priorities, and team members by their names from the current board context.
5. Emphasize actionability: tell the user exactly what they should do next.`;

// ─── Routes: AI Chat ─────────────────────────────────────────
app.post('/api/ai/chat', authenticateToken, async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    const boardContext = getBoardContext();

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const chatHistory = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }],
    }));

    const chat = model.startChat({
      history: chatHistory,
      systemInstruction: `${AI_SYSTEM_PROMPT}\n\nCURRENT BOARD STATE:\n${boardContext}`,
    });

    const result = await chat.sendMessage(message);
    const response = result.response.text();

    res.json({ response });
  } catch (error) {
    console.error('AI Chat Error:', error.message);
    res.status(500).json({ error: 'AI service error: ' + error.message });
  }
});

// ─── Routes: AI Enhance Task ─────────────────────────────────
app.post('/api/ai/enhance-task', async (req, res) => {
  try {
    const { taskId } = req.body;
    const task = data.tasks.find(t => t.id === taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are a project management AI. Enhance this task with a better, more detailed description. Also suggest the best priority and relevant tags.

Task Title: "${task.title}"
Current Description: "${task.description}"
Current Priority: ${task.priority}
Current Tags: ${(task.tags || []).join(', ')}

Available tags: ${tags.join(', ')}

Respond in this exact JSON format only (no markdown, no code blocks):
{"description": "enhanced description here", "priority": "high|medium|low", "tags": ["Tag1", "Tag2"], "suggestion": "brief one-line tip about this task"}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(text);

    // Update the task
    const idx = data.tasks.findIndex(t => t.id === taskId);
    if (idx !== -1) {
      data.tasks[idx].description = parsed.description;
      data.tasks[idx].priority = parsed.priority;
      data.tasks[idx].tags = parsed.tags.filter(t => tags.includes(t));
    }

    res.json({
      task: { ...data.tasks[idx], assigneeData: getUser(data.tasks[idx].assignee) },
      suggestion: parsed.suggestion,
    });
  } catch (error) {
    console.error('AI Enhance Error:', error.message);
    res.status(500).json({ error: 'AI service error: ' + error.message });
  }
});

// ─── Routes: AI Suggest Tasks ────────────────────────────────
app.post('/api/ai/suggest-tasks', authenticateToken, async (req, res) => {
  try {
    const boardContext = getBoardContext();
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are a project management AI. Based on the current board state, suggest 3 new tasks that would help the team progress.

${boardContext}

Respond in this exact JSON format only (no markdown, no code blocks):
[
  {"title": "task title", "description": "detailed description", "priority": "high|medium|low", "tags": ["Tag1"], "columnId": "col1 or col2", "reasoning": "why this task is needed"}
]

Available columns: col1 (Backlog), col2 (To Do)
Available tags: ${tags.join(', ')}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const suggestions = JSON.parse(text);

    res.json({ suggestions });
  } catch (error) {
    console.error('AI Suggest Error:', error.message);
    res.status(500).json({ error: 'AI service error: ' + error.message });
  }
});

// ─── Start Server ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 FocusGrid API running on http://localhost:${PORT}`);
});
