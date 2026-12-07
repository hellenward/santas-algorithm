import './App.css';
import questions from './questions.json';
import { useState, Fragment } from 'react';
import { Results } from './components/Results';

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userScore, setUserScore] = useState(0);
  const [shouldShowResult, setShouldShowResult] = useState(false);

  const isFinalQuestion = currentQuestion === questions.length - 1;
   console.log({
  currentQuestion,
  totalQuestions: questions.length,
  isFinalQuestion,
  shouldShowResult,
  question: questions[currentQuestion]
});

  const handleSubmit = (formData: FormData) => {
    const answer = Number(formData.get("answer"));

    setUserScore(prev => prev + answer);

    if (isFinalQuestion) {
      setShouldShowResult(true);
    } else {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const getButtonText = () => {
    return isFinalQuestion ? "Naughty or Nice?" : "Next!";
  };

  return (
    <section id="center">
      {!shouldShowResult ? (
        <form action={handleSubmit}>
          <div className="header">
            <h1>Santa's Algorithm</h1>
            <div className="beta">BETA</div>
          </div>

          <p className="instructions">
            Complete this form to discover whether you have been
            naughty or nice this year!
          </p>

          <div className="health-warning">
            <small>
              <span className="warning">Warning!</span> Santa's
              Algorithm is in beta. Results may not be accurate!
              Please do not operate while driving, operating heavy
              machinery or constructing mince pies. Santa cannot
              be held liable for any physical or emotional distress
              experienced while consulting this Algorithm.
            </small>
          </div>

          <br />
          <hr />

          <p className="question">
            {`${currentQuestion + 1}. ${questions[currentQuestion].question}`}
          </p>

          <br />

          <div className="options" key={currentQuestion}>
            {questions[currentQuestion].answers.map((answer, index) => (
              <Fragment key={index}>
                <label>
                  <input
                    type="radio"
                    name="answer"
                    value={answer.score}
                    className="option"
                    required
                  />
                  {answer.answer}
                </label>
                <br />
                <br />
              </Fragment>
            ))}
          </div>

          <button type="submit">{getButtonText()}</button>
        </form>
      ) : (
        <Results score={userScore} />
      )}
    </section>
  );
}

export default App;