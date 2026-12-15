import axios from "axios";

// Use Vite proxy during development.
// Use the backend URL directly in production.
const baseURL = import.meta.env.DEV
  ? ""
  : (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(
      /\/+$/,
      "",
    );

// Shared Axios configuration
const createClient = (url) => {
  return axios.create({
    baseURL: url,

    withCredentials: true,
    withXSRFToken: true,

    xsrfCookieName: "csrftoken",
    xsrfHeaderName: "X-CSRFToken",

    headers: {
      Accept: "application/json",
    },
  });
};

// Django REST Framework API
export const api = createClient(`${baseURL}/api/v1`);

// Django Allauth Headless API
export const authApi = createClient(baseURL);

// Shared response interceptors
const attachInterceptors = (instance) => {
  instance.interceptors.response.use(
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
};

attachInterceptors(api);
attachInterceptors(authApi);

export default api;
