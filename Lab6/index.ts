import mongoose from "mongoose";
import TodosDao from "./dao";
export default function Lab6(app) {
  const dao = TodosDao();
  const getStatus = (req, res) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    const connected = mongoose.connection.readyState === 1;
    res.json({
      mongo: configured && connected,
      database: connected ? mongoose.connection.name : "not configured",
      note: configured
        ? "DATABASE_CONNECTION_STRING is configured."
        : "DATABASE_CONNECTION_STRING is not set.",
    });
  };
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      const todos = await dao.findTodosByCompleted(completed === "true");
      res.json(todos);
      return;
    }
    const todos = await dao.findAllTodos();
    res.json(todos);
  };
  const findTodoById = async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.status(201).json(todo);
  };
  const updateTodo = async (req, res) => {
    const { todoId } = req.params;
    await dao.updateTodo(todoId, req.body);
    const todo = await dao.findTodoById(todoId);
    res.json(todo);
  };
  const deleteTodo = async (req, res) => {
    const status = await dao.deleteTodo(req.params.todoId);
    res.json(status);
  };
  app.get("/lab6/status", getStatus);
  app.get("/lab6/todos", findTodos);
  app.get("/lab6/todos/:todoId", findTodoById);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}