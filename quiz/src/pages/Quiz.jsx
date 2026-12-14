import { useState, useEffect } from "react";
import questionsData from "../data/questions";
import CategorySelect from "../components/CategorySelect";
import QuestionCard from "../components/QuestionCard";
import QuizResult from "../components/QuizResult";

const Quiz = () => {
  const [category, setCategory] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCategoryChange = (selectedCategory) => {
    const filteredQuestions = questionsData.filter(
      (que) => que.category === selectedCategory,
    );

    setCategory(selectedCategory);
    setQuestions(filteredQuestions);
    setCurrentIndex(0);
    setAnswers({});
    setIsSubmitted(false);
  };

  useEffect(() => {}, [category, questions]);

  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleAnswerChange = (questionId, selectedAnswer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: selectedAnswer }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const score = questions.filter(
    (question) => answers[question.id] === question.answer,
  ).length;

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setIsSubmitted(false);
  };

  return (
    <div className="container mt-4">
      <h2>Quiz Application</h2>

      {questions.length === 0 && (
        <CategorySelect
          category={category}
          onCategoryChange={handleCategoryChange}
        />
      )}

      {questions.length > 0 && (
        <>
          {!isSubmitted ? (
            <QuestionCard
              question={currentQuestion}
              onNext={handleNext}
              onPrevious={handlePrevious}
              currentIndex={currentIndex}
              totalQuestions={questions.length}
              selectedAnswer={answers[currentQuestion.id] || ""}
              onAnswerChange={handleAnswerChange}
              onSubmit={handleSubmit}
            />
          ) : (
            <QuizResult
              score={score}
              totalQuestions={questions.length}
              onRestart={handleRestart}
            />
          )}
        </>
      )}
    </div>
  );
};
export default Quiz;
