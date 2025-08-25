const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let todos = [];
let nextId = 1;

app.post('/todos', (req, res) => {
  const { text } = req.body;
  
  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Task text is required' });
  }

  const now = new Date();
  const deadline = new Date(now);
  deadline.setDate(deadline.getDate() + 2);

  const todo = {
    id: nextId.toString(),
    text: text.trim(),
    createdAt: now.toISOString(),
    deadline: deadline.toISOString()
  };

  todos.push(todo);
  nextId++;

  res.status(201).json(todo);
});

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.listen(PORT, () => {
  console.log(`Todo backend server running on http://localhost:${PORT}`);
});
