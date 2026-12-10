import axios from "axios";

const apiOrigin = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");
const unsafeMethods = new Set(["post", "put", "patch", "delete"]);
let csrfToken;

export const apiClient = axios.create({
  baseURL: apiOrigin,
  withCredentials: true,
  headers: { Accept: "application/json" },
});

async function ensureCsrfCookie() {
  if (!csrfToken) {
    const { data } = await axios.get(`${apiOrigin}/api/v1/csrf/`, {
      withCredentials: true,
    });
    csrfToken = data.csrfToken;
  }
  return csrfToken;
}

apiClient.interceptors.request.use(async (config) => {
  config.withCredentials = true;

  if (unsafeMethods.has(config.method?.toLowerCase())) {
    const csrfToken = await ensureCsrfCookie();
    if (csrfToken) {
      config.headers["X-CSRFToken"] = csrfToken;
    }
  }

  return config;
});

apiClient.interceptors.response.use((response) => {
  if (response.config.url?.includes("/_allauth/browser/v1/auth/")) {
    // Successful login, signup, and verification flows can rotate Django's
    // CSRF secret; fetch a fresh masked token before the next write request.
    csrfToken = undefined;
  }
  return response;
});

