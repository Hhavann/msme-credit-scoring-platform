import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import "./home.css";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="home-page">
      <div className="home-blob home-blob-1"></div>
      <div className="home-blob home-blob-2"></div>

      <nav className="navbar">
        <div className="logo">Kredit<span>Karo</span></div>
        <div className="nav-buttons">
          <button className="login-link" onClick={() => navigate("/login")}>Login</button>
          <button className="primary" onClick={() => navigate("/register")}>Get Started</button>
        </div>
      </nav>

      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-text">Smart Credit Scoring for MSMEs</h1>
          <p className="hero-subtext">
            Proprietary AI assessment using financial, behavioral, and alternative data 
            to unlock capital for your business.
          </p>
          <div className="hero-actions">
            <button className="cta" onClick={() => navigate("/register")}>
              Apply for Loan
            </button>
            <button className="cta-secondary" onClick={() => navigate("/login")}>
              View Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}