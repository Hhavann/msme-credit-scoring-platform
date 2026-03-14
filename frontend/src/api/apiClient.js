import axios from "axios";

/*
 * TODO: Must add JWT tokens for auth.
 */


const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


apiClient.interceptors.response.use(
  (response) => response,
  (error) => {

    console.error("API Error:", error.response?.data || error.message);

    alert(error.response?.data?.message || "Something went wrong with the API.");

    return Promise.reject(error);
  }
);

export default apiClient;