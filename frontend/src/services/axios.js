import axios from "axios";

// In development, proxy API calls through Vite so browser cookies remain
// first-party even when the frontend is opened as 127.0.0.1 or localhost.
const baseURL = import.meta.env.DEV
  ? ""
  : import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const api = axios.create({
  baseURL,

  withCredentials: true,
  withXSRFToken: true,

  xsrfCookieName: "csrftoken",
  xsrfHeaderName: "X-CSRFToken",

  headers: {
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (!error.response) {
      error.message =
        "Unable to connect to the server. Please check your connection.";
    }

    return Promise.reject(error);
  },
);

export default api;
