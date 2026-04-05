import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

import { questions } from "../utils/psychometricQuestions";
import { submitPsychometric } from "../api/applicationService";
import { getApplicationId } from "../utils/applicationStorage";

import "./psychometric.css";

export default function PsychometricTest() {
  const navigate = useNavigate();
  const questionRef = useRef(null);
  const startTimeRef = useRef(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);

  const question = questions[currentIndex];

  useEffect(() => {
    startTimeRef.current = Date.now();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(questionRef.current,
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, [currentIndex]);

  const handleAnswer = (value) => {
    const updated = [...answers];
    updated[currentIndex] = {
      qId: question.id,
      val: value
    };

    setAnswers(updated);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      submitTest(updated);
    }
  };

  const submitTest = async (finalAnswers) => {
    setLoading(true);
    const applicationId = getApplicationId();
    const elapsedMs = new Date().getTime() - startTimeRef.current;

    const payload = {
      applicationId,
      testMetadata: {
        timeTakenSeconds: Math.floor(elapsedMs / 1000),
        userDevice: "Desktop"
      },
      answers: finalAnswers
    };

    try {
      await submitPsychometric(applicationId, payload);

      gsap.to(questionRef.current, {
        opacity: 0,
        y: -20,
        onComplete: () => navigate("/transactions")
      });
    } catch (err) {
      console.error("Submission failed:", err);
      setLoading(false);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="psych-page">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="psych-card" ref={questionRef}>
        <div className="step-tag">STEP 02/03</div>

        <div className="progress-text">
          Question <span>{currentIndex + 1}</span> of {questions.length}
        </div>

        <div className="question-container">
          <h2>{question.text}</h2>
        </div>

        <div className="scale">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              className="option-btn"
              onClick={() => !loading && handleAnswer(num)}
              disabled={loading}
            >
              {num}
            </button>
          ))}
        </div>

        <div className="labels">
          <span>Strongly Disagree</span>
          <span>Strongly Agree</span>
        </div>

        {loading && <div className="submitting-overlay">Finalizing results...</div>}
      </div>
    </div>
  );
}
