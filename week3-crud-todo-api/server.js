const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory data store
let todos = [
  { id: 1, task: 'Learn Express', completed: true },
  { id: 2, task: 'Build a Todo API', completed: false },
];
let nextId = 3;

// Welcome route
app.get('/', (req, res) => {
  res.json({ message: 'Todo API is running', endpoints: '/todos' });
});

// READ all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// BONUS: READ only active (not completed) todos.
// Must be defined BEFORE /todos/:id, otherwise "active" is read as an id.
app.get('/todos/active', (req, res) => {
  res.json(todos.filter((t) => !t.completed));
});

// READ a single todo
app.get('/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json(todo);
});

// CREATE a todo (validates the "task" field)
app.post('/todos', (req, res) => {
  const { task } = req.body || {};
  if (typeof task !== 'string' || !task.trim()) {
    return res.status(400).json({ error: '"task" field is required' });
  }
  const todo = { id: nextId++, task: task.trim(), completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// UPDATE a todo
app.put('/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo not found' });

  const { task, completed } = req.body || {};
  if (task !== undefined) {
    if (typeof task !== 'string' || !task.trim()) {
      return res.status(400).json({ error: '"task" must be a non-empty string' });
    }
    todo.task = task.trim();
  }
  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: '"completed" must be true or false' });
    }
    todo.completed = completed;
  }
  res.json(todo);
});

// DELETE a todo
app.delete('/todos/:id', (req, res) => {
  const index = todos.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Todo not found' });
  const [removed] = todos.splice(index, 1);
  res.json({ message: 'Todo deleted', todo: removed });
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
