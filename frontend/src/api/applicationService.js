import apiClient from "./apiClient";

export const registerUser = async (data) => {
  const response = await apiClient.post("/auth/register", data);
  return response.data;
};

export const loginUser = async (data) => {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
};

export const createApplication = async (data) => {
  const response = await apiClient.post("/applications", data);
  return response.data;
};

export const submitPsychometric = async (applicationId, data) => {
  const response = await apiClient.post(`/applications/${applicationId}/psychometric`, data);
  return response.data;
};

export const submitTransactions = async (applicationId, data) => {
  const response = await apiClient.post(`/applications/${applicationId}/transactions`, data);
  return response.data;
};

export const getApplicationResult = async (applicationId) => {
  const response = await apiClient.get(`/applications/${applicationId}/result`);
  return response.data;
};

export const getAllApplications = async () => {
  const response = await apiClient.get("/admin/applications");
  return response.data;
};
