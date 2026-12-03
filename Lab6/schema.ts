import mongoose from "mongoose";
const todoSchema = new mongoose.Schema({
  _id: String,
  title: String,
  completed: { type: Boolean, default: false },
  description: { type: String, default: "" },
},
{ collection: "todos" });
export default todoSchema;