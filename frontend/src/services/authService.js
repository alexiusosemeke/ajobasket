import api from "./axios.js";

const AUTH_URL = "/_allauth/browser/v1/auth";

async function postAuth(endpoint, data) {
  await authService.getCsrfCookie();
  const response = await api.post(endpoint, data, {
    // allauth uses 401 for pending unauthenticated flows and 409 when a session
    // already exists. Keep both response bodies available to the auth pages.
    validateStatus: (status) =>
      (status >= 200 && status < 300) || status === 401 || status === 409,
  });
  return { ...response.data, httpStatus: response.status };
}

export function authErrorMessage(error) {
  const data = error?.response?.data;
  const messages = Array.isArray(data?.errors)
    ? data.errors.map((item) => item.message).filter(Boolean)
    : [];
  if (messages?.length) return messages.join(" ");

  const detail = data?.detail || data?.message;
  if (typeof detail === "string") return detail;
  const status = error?.response?.status;
  if (status === 401) return "Your email or password was not accepted. Check your details and try again.";
  if (status === 403) return "Sign up is currently unavailable. Please contact support for help.";
  if (status === 409) return "There is already an active account session in this browser.";
  if (status === 400) return "Some of the information is invalid. Check the form and try again.";
  if (typeof error?.message === "string" && error.message) return error.message;
  return "Something went wrong. Please try again.";
}

export const authService = {
  async getCsrfCookie() {
    const response = await api.get("/api/v1/csrf/");
    if (response.data?.csrfToken) {
      api.defaults.headers.common["X-CSRFToken"] = response.data.csrfToken;
    }
    return response.data;
  },

  async getCurrentUser() {
    try {
      const response = await api.get("/api/v1/me/");
      return response.data;
    } catch (error) {
      if ([401, 403].includes(error.response?.status)) return null;
      throw error;
    }
  },

  async getPhoneNumbers() {
    const response = await api.get("/_allauth/browser/v1/account/phone");
    return response.data;
  },

  async changePassword(currentPassword, newPassword) {
    await this.getCsrfCookie();
    const response = await api.post(
      "/_allauth/browser/v1/account/password/change",
      { current_password: currentPassword, new_password: newPassword },
    );
    return response.data;
  },

  async signIn(email, password) {
    return postAuth(`${AUTH_URL}/login`, { email, password });
  },

  async signUp({ firstName, lastName, email, password }) {
    return postAuth(`${AUTH_URL}/signup`, {
      first_name: firstName,
      last_name: lastName,
      email,
      password,
    });
  },

  async signOut() {
    await this.getCsrfCookie();
    try {
      const response = await api.delete(`${AUTH_URL}/session`);
      return response.data;
    } catch (error) {
      if ([401, 403].includes(error.response?.status)) return null;
      throw error;
    }
  },

  async verifyEmail(key) {
    return postAuth(`${AUTH_URL}/email/verify`, { key });
  },

  async resendEmailVerification() {
    return postAuth(`${AUTH_URL}/email/verify/resend`, {});
  },

  async requestPasswordReset(email) {
    return postAuth(`${AUTH_URL}/password/request`, { email });
  },

  async getPasswordResetInfo(key) {
    const response = await api.get(`${AUTH_URL}/password/reset`, {
      headers: { "X-Password-Reset-Key": key },
    });
    return response.data;
  },

  async resetPassword(key, password) {
    return postAuth(`${AUTH_URL}/password/reset`, {
      key,
      password,
    });
  },
};

// Keep the default export for existing layout imports.
export default authService;
