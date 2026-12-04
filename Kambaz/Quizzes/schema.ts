import mongoose from "mongoose";
// Sub-documents need `_id: String` for uuid ids.
const choiceSchema = new mongoose.Schema({
  _id: String,
  text: String,
  correct: Boolean,
});
const questionSchema = new mongoose.Schema({
  _id: String,
  // `type` is a Mongoose keyword, so it needs { type: String }
  type: {
    type: String,
    enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_IN_BLANK"],
    default: "MULTIPLE_CHOICE",
  },
  title: { type: String, default: "New Question" },
  points: { type: Number, default: 1 },
  question: { type: String, default: "" }, // HTML
  choices: [choiceSchema], // MULTIPLE_CHOICE
  correctAnswer: { type: Boolean, default: true }, // TRUE_FALSE
  possibleAnswers: [String], // FILL_IN_BLANK
});
const quizSchema = new mongoose.Schema(
  {
    _id: String,
    course: String,
    title: { type: String, default: "New Quiz" },
    description: { type: String, default: "" }, // HTML
    published: { type: Boolean, default: false },
    quizType: {
      type: String,
      enum: ["GRADED_QUIZ", "PRACTICE_QUIZ", "GRADED_SURVEY", "UNGRADED_SURVEY"],
      default: "GRADED_QUIZ",
    },
    points: { type: Number, default: 0 }, // sum of question points
    assignmentGroup: {
      type: String,
      enum: ["QUIZZES", "EXAMS", "ASSIGNMENTS", "PROJECT"],
      default: "QUIZZES",
    },
    shuffleAnswers: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 20 }, // minutes
    multipleAttempts: { type: Boolean, default: false },
    howManyAttempts: { type: Number, default: 1 },
    showCorrectAnswers: {
      type: String,
      enum: ["IMMEDIATELY", "AFTER_DUE_DATE", "NEVER"],
      default: "IMMEDIATELY",
    },
    accessCode: { type: String, default: "" },
    oneQuestionAtATime: { type: Boolean, default: true },
    webcamRequired: { type: Boolean, default: false },
    lockQuestionsAfterAnswering: { type: Boolean, default: false },
    // ISO UTC strings, "" = no limit
    due: { type: String, default: "" },
    available: { type: String, default: "" },
    until: { type: String, default: "" },
    questions: [questionSchema],
  },
  { collection: "quizzes" }
);
export default quizSchema;
