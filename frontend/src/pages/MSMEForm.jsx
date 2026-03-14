import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import "./msmeForm.css";

// Service Imports
import { createApplication } from "../api/applicationService";
import { saveApplicationId } from "../utils/applicationStorage";

export default function MSMEForm() {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    legalName: "",
    registrationId: "",
    industry: "",
    incorporationDate: "",
    annualRevenue: ""
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, { y: 40, opacity: 0, duration: 1, ease: "power4.out" });
      gsap.from(".animate-in", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.2
      });
    });
    return () => ctx.revert();
  }, []);

  const validate = () => {
    let newErrors = {};
    if (!formData.legalName) newErrors.legalName = "Business name is required";
    if (!formData.registrationId) newErrors.registrationId = "ID is required";
    if (!formData.industry) newErrors.industry = "Please specify industry";
    if (!formData.incorporationDate) newErrors.incorporationDate = "Date is required";
    if (!formData.annualRevenue || formData.annualRevenue <= 0) {
      newErrors.annualRevenue = "Enter a valid revenue";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // GSAP Shake effect for errors
      gsap.to(cardRef.current, { x: 10, duration: 0.1, repeat: 3, yoyo: true });
      return;
    }

    setLoading(true);

    const payload = {
      ownerId: "550e8400-e29b-41d4-a716-446655440000",
      businessInfo: formData
    };

    try {
      const res = await createApplication(payload);
      saveApplicationId(res.applicationId);
      
      gsap.to(cardRef.current, { 
        opacity: 0, 
        scale: 0.95, 
        duration: 0.4, 
        onComplete: () => navigate("/psychometric") 
      });
      
    } catch (err) {
      console.error("Submission Error:", err);
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="form-card" ref={cardRef}>
        <div className="accent-bar"></div>
        <h1 className="animate-in">MSME Loan Application</h1>
        <p className="animate-in">Quick details to verify your business status.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className={`input-group animate-in ${errors.legalName ? 'error' : ''}`}>
            <label>Business Legal Name</label>
            <input name="legalName" onChange={handleChange} placeholder="Legal Name" />
            {errors.legalName && <span className="error-msg">{errors.legalName}</span>}
          </div>

          <div className={`input-group animate-in ${errors.registrationId ? 'error' : ''}`}>
            <label>Registration ID</label>
            <input name="registrationId" onChange={handleChange} placeholder="Udyam / GSTIN" />
            {errors.registrationId && <span className="error-msg">{errors.registrationId}</span>}
          </div>

          <div className={`input-group animate-in ${errors.industry ? 'error' : ''}`}>
            <label>Industry</label>
            <input name="industry" onChange={handleChange} placeholder="e.g. Retail" />
            {errors.industry && <span className="error-msg">{errors.industry}</span>}
          </div>

          <div className="input-row animate-in">
            <div className={`input-group ${errors.incorporationDate ? 'error' : ''}`}>
              <label>Inc. Date</label>
              <input type="date" name="incorporationDate" onChange={handleChange} />
            </div>
            <div className={`input-group ${errors.annualRevenue ? 'error' : ''}`}>
              <label>Annual Revenue</label>
              <input type="number" name="annualRevenue" onChange={handleChange} placeholder="Amount" />
            </div>
          </div>

          <button type="submit" className="animate-in submit-btn" disabled={loading}>
            {loading ? <span className="loader-text">Verifying...</span> : <>Continue <span className="arrow">→</span></>}
          </button>
        </form>
      </div>
    </div>
  );
}