import apiClient from "./apiClient";

//POST /api/v1/applications
// export const createApplication = async (data) => {
//   const response = await apiClient.post("/applications", data);
//   return response.data;
// };

// //POST /applications/{uuid}/psychometric
// export const submitPsychometric = async (applicationId, data) => {
//   const response = await apiClient.post(
//     `/applications/${applicationId}/psychometric`,
//     data
//   );
//   return response.data;
// };


// // POST /applications/{uuid}/transactions
// export const submitTransactions = async (applicationId, data) => {
//   const response = await apiClient.post(
//     `/applications/${applicationId}/transactions`,
//     data
//   );
//   return response.data;
// };

// //GET /applications/{uuid}/result
// export const getApplicationResult = async (applicationId) => {
//   const response = await apiClient.get(`/applications/${applicationId}/result`);
//   return response.data;
// };

// POST /api/v1/auth/register

// POST /api/v1/auth/login

//dummydata check
export const createApplication = async (data) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    applicationId: "123e4567-e89b-12d3-a456-426614174000",
    data
  };
};

export const submitPsychometric = async (applicationId, data) => {
  console.log("DEBUG: Sending to Backend ->", data);

  await new Promise((resolve) => setTimeout(resolve, 500));

  return { 
    status: "success",
    applicationId,
    data
  };
};

export const submitTransactions = async (applicationId, data) => {
  console.log("DEBUG: Transactions Data ->", data);
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { status: "success", applicationId, data };
};

// GET /api/v1/applications/{uuid}/result
export const getApplicationResult = async (applicationId) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  return {
    applicationId: applicationId,
    score: {
      total: 742,
      maxPossible: 850,
      breakdown: {
        financials: 400,
        psychometric: 200,
        alternativeData: 142
      }
    },
    decision: {
      status: "APPROVED",
      grade: "B+",
      loanTerms: {
        offeredAmount: 15000.00,
        interestRate: 9.5,
        tenureMonths: 18,
        repaymentStart: "2026-04-01"
      }
    },
    visuals: {
      cashFlowChart: [
        { month: "Jan", val: 4000 },
        { month: "Feb", val: 5500 },
        { month: "Mar", val: 4800 },
        { month: "Apr", val: 6200 }
      ]
    }
  };
};

// GET /admin/applications
export const getAllApplications = async () => {
  const response = await apiClient.get("/admin/applications");
  return response.data;
};