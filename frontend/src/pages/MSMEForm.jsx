import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import "./msmeForm.css";

import { createApplication } from "../api/applicationService";
import { getOwnerId, saveApplicationId } from "../utils/applicationStorage";

const FormInput = ({ label, name, type = "text", placeholder, error, onChange, className = "", min }) => (
  <div className={`input-group animate-in ${error ? "error" : ""} ${className}`}>
    <label htmlFor={name}>{label}</label>
    <input
      id={name}
      type={type}
      name={name}
      onChange={onChange}
      placeholder={placeholder}
      min={min}
    />
    {error && <span className="error-msg">{error}</span>}
  </div>
);

export default function MSMEForm() {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const progressRef = useRef(null);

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
    if (!getOwnerId()) {
      navigate("/login");
      return;
    }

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
      gsap.to(progressRef.current, { width: "33%", duration: 1.2, ease: "power2.inOut", delay: 0.5 });
    });
    return () => ctx.revert();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      if (!formData[key]) newErrors[key] = "Required";
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      gsap.to(cardRef.current, { x: 8, duration: 0.08, repeat: 3, yoyo: true });
      return;
    }

    setLoading(true);
    try {
      const res = await createApplication({
        ownerId: getOwnerId(),
        businessInfo: {
          ...formData,
          annualRevenue: Number(formData.annualRevenue),
          legalName: formData.legalName.trim(),
          registrationId: formData.registrationId.trim(),
          industry: formData.industry.trim()
        }
      });
      saveApplicationId(res.applicationId);

      gsap.to(progressRef.current, { width: "66%", duration: 0.4 });
      gsap.to(cardRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        onComplete: () => navigate("/psychometric")
      });
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="form-card" ref={cardRef}>
        <div className="progress-container">
          <div className="progress-bar" ref={progressRef}></div>
        </div>

        <div className="step-indicator animate-in">STEP 01/03</div>
        <div className="accent-bar animate-in"></div>
        <h1 className="animate-in">Business Details</h1>
        <p className="animate-in">Provide your official MSME registration info.</p>

        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            label="Legal Name"
            name="legalName"
            placeholder="Official Business Name"
            error={errors.legalName}
            onChange={handleChange}
          />

          <FormInput
            label="Registration ID"
            name="registrationId"
            placeholder="GSTIN / Udyam Number"
            error={errors.registrationId}
            onChange={handleChange}
          />

          <FormInput
            label="Industry"
            name="industry"
            placeholder="e.g. Manufacturing"
            error={errors.industry}
            onChange={handleChange}
          />

          <div className="input-row animate-in">
            <FormInput
              label="Inc. Date"
              name="incorporationDate"
              type="date"
              error={errors.incorporationDate}
              onChange={handleChange}
            />
            <FormInput
              label="Annual Revenue"
              name="annualRevenue"
              type="number"
              placeholder="0.00"
              error={errors.annualRevenue}
              onChange={handleChange}
              min="0"
            />
          </div>

          <button type="submit" className="submit-btn animate-in" disabled={loading}>
            {loading ? <span className="loader-text">Saving...</span> : <>Continue <span className="arrow">&rarr;</span></>}
          </button>
        </form>
      </div>
    </div>
  );
}
