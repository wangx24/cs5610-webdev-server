import { v4 as uuidv4 } from "uuid";
import model from "./model";
export default function TodosDao() {
  const findAllTodos = () => model.find();
  const findTodosByCompleted = (completed) => model.find({ completed });
  const findTodoById = (todoId) => model.findById(todoId);
  const createTodo = (todo) => {
    const newTodo = { ...todo, _id: uuidv4() };
    return model.create(newTodo);
  };
  const updateTodo = (todoId, todoUpdates) =>
    model.updateOne({ _id: todoId }, { $set: todoUpdates });
  const deleteTodo = (todoId) => model.deleteOne({ _id: todoId });
  return {
    findAllTodos, findTodosByCompleted, findTodoById,
    createTodo, updateTodo, deleteTodo,
  };
}