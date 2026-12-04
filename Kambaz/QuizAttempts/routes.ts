import QuizAttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";
import { gradeQuiz, availabilityOf } from "../Quizzes/grade";
import { requireUser } from "../auth";
const UNAVAILABLE_MESSAGES = {
  NOT_AVAILABLE: "This quiz is not available yet.",
  CLOSED: "This quiz is closed.",
};
export default function QuizAttemptRoutes(app, db) {
  const dao = QuizAttemptsDao(db);
  const quizzesDao = QuizzesDao(db);
  const findMyAttemptForQuiz = async (req, res) => {
    const currentUser = requireUser(req, res);
    if (!currentUser) return;
    const attempt = await dao.findAttempt(currentUser._id, req.params.quizId);
    res.json(attempt);
  };
  const findMyAttemptsForCourse = async (req, res) => {
    const currentUser = requireUser(req, res);
    if (!currentUser) return;
    const attempts = await dao.findAttemptsForCourse(
      currentUser._id,
      req.params.courseId
    );
    res.json(attempts);
  };
  // Body: { answers: [{ question, answer }], accessCode }
  const submitAttempt = async (req, res) => {
    const currentUser = requireUser(req, res);
    if (!currentUser) return;
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz || !quiz.published) {
      res.status(404).json({ message: "Quiz not found." });
      return;
    }
    const availability = availabilityOf(quiz);
    if (availability !== "AVAILABLE") {
      res.status(403).json({ message: UNAVAILABLE_MESSAGES[availability] });
      return;
    }
    if (quiz.accessCode && req.body.accessCode !== quiz.accessCode) {
      res.status(403).json({ message: "Incorrect access code." });
      return;
    }
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    const existing = await dao.findAttempt(currentUser._id, quiz._id);
    if (existing && existing.attemptCount >= allowed) {
      res.status(403).json({ message: "No attempts left for this quiz." });
      return;
    }
    const { score, answers } = gradeQuiz(quiz, req.body.answers);
    const attempt = await dao.saveAttempt(currentUser._id, quiz, answers, score);
    res.json(attempt);
  };
  app.get("/api/quizzes/:quizId/attempts/current", findMyAttemptForQuiz);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/courses/:courseId/attempts/current", findMyAttemptsForCourse);
}
