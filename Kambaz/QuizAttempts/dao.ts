import model from "./model";
const attemptId = (userId, quizId) => `${userId}-${quizId}`;
export default function QuizAttemptsDao(db) {
  const findAttempt = (userId, quizId) =>
    model.findById(attemptId(userId, quizId));
  const findAttemptsForCourse = (userId, courseId) =>
    model.find({ user: userId, course: courseId });
  // Create on first attempt, otherwise overwrite and count +1.
  const saveAttempt = (userId, quiz, answers, score) =>
    model.findOneAndUpdate(
      { _id: attemptId(userId, quiz._id) },
      {
        $set: {
          quiz: quiz._id,
          course: quiz.course,
          user: userId,
          answers,
          score,
          submittedAt: new Date().toISOString(),
        },
        $inc: { attemptCount: 1 },
      },
      { upsert: true, returnDocument: "after" }
    );
  const deleteAttemptsForQuiz = (quizId) => model.deleteMany({ quiz: quizId });
  return {
    findAttempt,
    findAttemptsForCourse,
    saveAttempt,
    deleteAttemptsForQuiz,
  };
}
