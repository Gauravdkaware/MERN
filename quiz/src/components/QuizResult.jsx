const QuizResult = ({ score, totalQuestions, onRestart }) => {
  return (
    <div className="card p-4 mt-3 text-center">
      <h3>Quiz Completed!</h3>

      <h4>
        Your Score: {score} / {totalQuestions}
      </h4>

      <button className="btn btn-primary" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
};

export default QuizResult;
