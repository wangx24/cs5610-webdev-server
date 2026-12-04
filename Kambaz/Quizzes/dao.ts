import { v4 as uuidv4 } from "uuid";
import model from "./model";
const totalPoints = (questions = []) =>
  questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);
export default function QuizzesDao(db) {
  const findQuizzesForCourse = (courseId) => model.find({ course: courseId });
  const findPublishedQuizzesForCourse = (courseId) =>
    model.find({ course: courseId, published: true });
  const findQuizById = (quizId) => model.findById(quizId);
  const createQuiz = (quiz) => {
    const newQuiz = { ...quiz, _id: uuidv4() };
    return model.create(newQuiz);
  };
  const updateQuiz = (quizId, quizUpdates) => {
    const updates = { ...quizUpdates };
    delete updates._id;
    if (Array.isArray(updates.questions)) {
      updates.points = totalPoints(updates.questions);
    }
    return model.updateOne({ _id: quizId }, { $set: updates });
  };
  const deleteQuiz = (quizId) => model.deleteOne({ _id: quizId });
  return {
    findQuizzesForCourse,
    findPublishedQuizzesForCourse,
    findQuizById,
    createQuiz,
    updateQuiz,
    deleteQuiz,
  };
}
