import QuizzesDao from "./dao";
import QuizAttemptsDao from "../QuizAttempts/dao";
import { gradeQuiz, hideAnswers } from "./grade";
import { isFaculty, requireFaculty } from "../auth";
export default function QuizRoutes(app, db) {
  const dao = QuizzesDao(db);
  const attemptsDao = QuizAttemptsDao(db);
  // Non-faculty only see published quizzes, without answers.
  const findQuizzesForCourse = async (req, res) => {
    const { courseId } = req.params;
    if (isFaculty(req.session["currentUser"])) {
      res.json(await dao.findQuizzesForCourse(courseId));
      return;
    }
    const quizzes = await dao.findPublishedQuizzesForCourse(courseId);
    res.json(quizzes.map(hideAnswers));
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    const faculty = isFaculty(req.session["currentUser"]);
    if (!quiz || (!quiz.published && !faculty)) {
      res.status(404).json({ message: "Quiz not found." });
      return;
    }
    res.json(faculty ? quiz : hideAnswers(quiz));
  };
  const createQuizForCourse = async (req, res) => {
    if (!requireFaculty(req, res)) return;
    const created = await dao.createQuiz({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(created);
  };
  const updateQuiz = async (req, res) => {
    if (!requireFaculty(req, res)) return;
    const status = await dao.updateQuiz(req.params.quizId, req.body);
    res.send(status);
  };
  const deleteQuiz = async (req, res) => {
    if (!requireFaculty(req, res)) return;
    const { quizId } = req.params;
    await attemptsDao.deleteAttemptsForQuiz(quizId);
    const status = await dao.deleteQuiz(quizId);
    res.send(status);
  };
  // Preview grading, nothing is stored.
  const gradePreview = async (req, res) => {
    if (!requireFaculty(req, res)) return;
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found." });
      return;
    }
    res.json(gradeQuiz(quiz, req.body.answers));
  };
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
  app.post("/api/quizzes/:quizId/grade", gradePreview);
}
