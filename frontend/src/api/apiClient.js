import axios from "axios";

const getApiErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (typeof error.response?.data === "string" && error.response.data.trim()) {
    return error.response.data;
  }

  if (error.code === "ERR_NETWORK") {
    return "Cannot reach the backend API. Make sure the backend is running on http://localhost:8081.";
  }

  return "Something went wrong with the API.";
};

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8081/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    alert(getApiErrorMessage(error));

    return Promise.reject(error);
  }
);

export default apiClient;
