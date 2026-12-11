import { apiClient } from "./apiClient.js";

const allauthBasePath = "/api/auth/browser/v1";

export class AuthApiError extends Error {
  constructor(message, errors = []) {
    super(message);
    this.name = "AuthApiError";
    this.errors = errors;
  }
}

export function authErrorMessage(error) {
  if (error instanceof AuthApiError) {
    return error.message;
  }
  return "We couldn’t reach the account service. Please try again.";
}

function toAuthApiError(error) {
  if (error instanceof AuthApiError) {
    return error;
  }

  const payload = error?.response?.data;
  const errors = Array.isArray(payload?.errors) ? payload.errors : [];
  const message =
    errors
      .map(({ message: errorMessage }) => errorMessage)
      .filter(Boolean)
      .join(" ") ||
    payload?.detail ||
    payload?.message ||
    (error?.response
      ? `The request failed (${error.response.status}).`
      : "We couldn’t reach the account service. Please try again.");

  return new AuthApiError(message, errors);
}

async function request(
  endpoint,
  { method = "POST", data, headers = {}, allowStatuses = [] } = {},
) {
  try {
    const response = await apiClient({
      url: `${allauthBasePath}/${endpoint}`,
      method,
      data,
      headers,
      validateStatus: (status) =>
        (status >= 200 && status < 300) || allowStatuses.includes(status),
    });

    return response.data;
  } catch (error) {
    throw toAuthApiError(error);
  }
}

async function getCurrentUser() {
  try {
    const { data } = await apiClient.get("/api/v1/me/");
    return data;
  } catch (error) {
    if ([401, 403].includes(error?.response?.status)) {
      return null;
    }
    throw toAuthApiError(error);
  }
}

export const authService = {
  signIn(email, password) {
    return request("auth/login", {
      data: { email, password },
      allowStatuses: [401],
    });
  },

  signUp({ firstName, lastName, email, password }) {
    return request("auth/signup", {
      data: {
        first_name: firstName,
        last_name: lastName,
        email,
        password,
      },
      allowStatuses: [401],
    });
  },

  async verifyEmail(key) {
    await request("auth/email/verify", {
      method: "GET",
      headers: { "X-Email-Verification-Key": key },
    });
    return request("auth/email/verify", {
      data: { key },
      allowStatuses: [401],
    });
  },

  requestPasswordReset(email) {
    return request("auth/password/request", { data: { email } });
  },

  resetPassword(key, password) {
    return request("auth/password/reset", {
      data: { key, password },
      allowStatuses: [401],
    });
  },

  signOut() {
    return request("auth/session", { method: "DELETE" });
  },

  getCurrentUser,
};
