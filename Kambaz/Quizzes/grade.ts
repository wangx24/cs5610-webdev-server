// Answers are strings: choice _id, "true"/"false", or typed text.
const normalize = (text) => String(text ?? "").trim().toLowerCase();

export function isCorrect(question, answer) {
  if (answer === "") return false;
  switch (question.type) {
    case "MULTIPLE_CHOICE":
      return question.choices.some((c) => c.correct && c._id === answer);
    case "TRUE_FALSE":
      return String(question.correctAnswer) === answer;
    case "FILL_IN_BLANK":
      return question.possibleAnswers.some(
        (possible) => normalize(possible) === normalize(answer)
      );
    default:
      return false;
  }
}

// answers: [{ question, answer }] -> { score, answers: [{ question, answer, correct }] }
export function gradeQuiz(quiz, answers = []) {
  const answerFor = new Map(
    answers.map((a) => [a.question, String(a.answer ?? "")])
  );
  let score = 0;
  const graded = quiz.questions.map((question) => {
    const answer = answerFor.get(question._id) ?? "";
    const correct = isCorrect(question, answer);
    if (correct) score += question.points;
    return { question: question._id, answer, correct };
  });
  return { score, answers: graded };
}

// Quiz copy without correct answers or the access code, for students.
export function hideAnswers(quiz) {
  const copy = quiz.toObject();
  // Students only learn whether a code is needed.
  copy.accessCodeRequired = Boolean(copy.accessCode);
  copy.accessCode = "";
  copy.questions = copy.questions.map((q) => ({
    ...q,
    choices: q.choices.map(({ correct, ...choice }) => choice),
    correctAnswer: undefined,
    possibleAnswers: [],
  }));
  return copy;
}

export function availabilityOf(quiz, now = new Date()) {
  if (quiz.available && now < new Date(quiz.available)) return "NOT_AVAILABLE";
  if (quiz.until && now > new Date(quiz.until)) return "CLOSED";
  return "AVAILABLE";
}
