import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import './index.css';
import './styles/main.css';

//code to test axios API without backend 
//import {
//   createApplication,
//   submitPsychometric,
//   submitTransactions,
//   getApplicationResult
// } from "./api/applicationService";

// window.testAPI = {
//   createApplication,
//   submitPsychometric,
//   submitTransactions,
//   getApplicationResult
// };


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
      <App />
  </React.StrictMode>
);