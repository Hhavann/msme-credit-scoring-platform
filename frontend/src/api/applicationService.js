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

//GET /applications/{uuid}/result
export const getApplicationResult = async (applicationId) => {
  const response = await apiClient.get(`/applications/${applicationId}/result`);
  return response.data;
};

// GET /admin/applications
export const getAllApplications = async () => {
  const response = await apiClient.get("/admin/applications");
  return response.data;
};