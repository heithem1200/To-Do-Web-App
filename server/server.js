const express = require('express');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/todos';

const Todo = mongoose.model('Todo', new mongoose.Schema({
  title: { type: String, required: true },
  done: { type: Boolean, default: false }
}));

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/todos', async (req, res) => {
  const todos = await Todo.find().sort({ _id: -1 });
  res.json(todos);
});

app.post('/api/todos', async (req, res) => {
  const title = (req.body.title || '').trim();
  if (!title) {
    return res.status(400).json({ error: 'title is required' });
  }
  const todo = await Todo.create({ title });
  res.status(201).json(todo);
});

app.put('/api/todos/:id', async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    { done: Boolean(req.body.done) },
    { returnDocument: 'after' }
  );
  if (!todo) {
    return res.status(404).json({ error: 'todo not found' });
  }
  res.json(todo);
});

app.delete('/api/todos/:id', async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

mongoose.connect(MONGO_URL)
  .then(() => {
    app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
  })
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
