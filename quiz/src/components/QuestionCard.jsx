const QuestionCard = ({
  question,
  onNext,
  onPrevious,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  onAnswerChange,
  onSubmit,
}) => {
  return (
    <div className="card p-3 mt-3">
      <h5>
        {currentIndex + 1}. {question.question}
      </h5>
      {question.options.map((option, index) => (
        <div className="form-check" key={index}>
          <input
            className="form-check-input"
            type="radio"
            name={`question-${question.id}`}
            value={option}
            id={`option-${index}`}
            checked={selectedAnswer === option}
            onChange={() => onAnswerChange(question.id, option)}
          />
          <label className="form-check-label" htmlFor={`option-${index}`}>
            {option}
          </label>
        </div>
      ))}

      <div className="d-flex justify-content-between mt-3">
        <button
          className="btn btn-secondary"
          onClick={onPrevious}
          disabled={currentIndex === 0}
        >
          Previous
        </button>
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={currentIndex === totalQuestions - 1}
        >
          Next
        </button>
        {currentIndex === totalQuestions - 1 && (
          <button className="btn btn-success mt-3" onClick={onSubmit}>
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;
