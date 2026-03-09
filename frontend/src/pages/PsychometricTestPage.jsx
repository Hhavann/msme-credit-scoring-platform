import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const questions = [
  "I carefully plan my business expenses rather than making impulsive purchases.",
  "When faced with a business setback, I quickly find alternative solutions.",
  "I am comfortable taking calculated financial risks to grow my business.",
  "I regularly track my business income and expenses.",
  "I consistently meet my financial obligations and deadlines."
];

const PsychometricTestPage = () => {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState({});

  const handleSelect = (qIndex, value) => {
    setAnswers({ ...answers, [qIndex]: value });
  };

  const isComplete = Object.keys(answers).length === questions.length;
  const progress = (Object.keys(answers).length / questions.length) * 100;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isComplete) {
      navigate('/dashboard'); // Proceed to dashboard/results after completion
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-h2 font-bold mb-2">Psychometric Assessment</h1>
        <p className="text-muted">
          Your answers help us understand your business mindset and improve your alternative credit score.
        </p>
      </div>

      <div className="card mb-8">
        <div className="flex justify-between text-sm font-medium mb-2">
          <span>Completion Progress</span>
          <span className="text-primary">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-color-border rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((question, qIndex) => (
          <div key={qIndex} className="card">
            <h3 className="text-body font-medium mb-4">{qIndex + 1}. {question}</h3>
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-sm text-muted hidden sm:block">Strongly Disagree</span>
              
              <div className="flex justify-between w-full sm:w-auto gap-2 sm:gap-6">
                {[1, 2, 3, 4, 5].map((val) => (
                  <label key={val} className="flex flex-col items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name={`question-${qIndex}`} 
                      value={val}
                      checked={answers[qIndex] === val}
                      onChange={() => handleSelect(qIndex, val)}
                      className="sr-only"
                    />
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all
                      ${answers[qIndex] === val 
                        ? 'bg-primary text-surface shadow-md transform scale-110 border-2 border-primary-light' 
                        : 'bg-surface text-muted border-2 border-color-border hover:border-primary'}
                    `}>
                      {val}
                    </div>
                  </label>
                ))}
              </div>
              
              <span className="text-sm text-muted hidden sm:block">Strongly Agree</span>
            </div>
            <div className="flex justify-between w-full sm:hidden mt-2 px-1">
              <span className="text-xs text-muted">Disagree</span>
              <span className="text-xs text-muted">Agree</span>
            </div>
          </div>
        ))}

        <div className="flex justify-end pt-4">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={!isComplete}
          >
            Submit Assessment
          </button>
        </div>
      </form>
    </div>
  );
};

export default PsychometricTestPage;
