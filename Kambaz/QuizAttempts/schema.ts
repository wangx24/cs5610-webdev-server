import mongoose from "mongoose";
// One record per student per quiz (last attempt only).
const quizAttemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    course: String,
    user: { type: String, ref: "UserModel" },
    attemptCount: { type: Number, default: 0 },
    answers: [
      {
        _id: false,
        question: String,
        answer: String,
        correct: Boolean,
      },
    ],
    score: Number,
    submittedAt: String,
  },
  { collection: "quizAttempts" }
);
export default quizAttemptSchema;
