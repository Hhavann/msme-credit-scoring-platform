import { createApplication } from "../api/applicationService";
import { saveApplicationId } from "../utils/applicationStorage";
import { useState } from "react";

export default function MSMEForm() {
  const [formData, setFormData] = useState({
    ownerId: "550e8400-e29b-41d4-a716-446655440000",
    businessInfo: {
      legalName: "Quantum Tech Solutions",   // hardcoded for now
      registrationId: "REG-991122-B",
      industry: "E-commerce",
      incorporationDate: "2022-01-15",
      annualRevenue: 150000,
    },
  });

  const handleSubmit = async () => {
    try {
      const result = await createApplication(formData);
      saveApplicationId(result.applicationId);
      console.log("Application created:", result);
      alert("Application submitted successfully!");
    } catch (err) {
      console.error("Error submitting application:", err);
      alert("Failed to submit application.");
    }
  };

  return (
    <div>
      <h1>MSME Application Form</h1>
      <button onClick={handleSubmit}>Submit Application</button>
    </div>
  );
}