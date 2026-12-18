const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(e => console.log(e));

const Todo = mongoose.model('Todo', new mongoose.Schema({
  title: String,
  done: { type: Boolean, default: false }
}));

app.get('/todos', async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

app.post('/todos', async (req, res) => {
  const todo = await Todo.create({ title: req.body.title });
  res.json(todo);
});

app.delete('/todos/:id', async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ msg: "deleted" });
});

app.listen(5000, () => console.log("Server 5000 pe chal gaya"));