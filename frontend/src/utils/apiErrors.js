export const handleApiErrors = (error, setError, validFields = []) => {
  const response = error?.response;
  const data = response?.data;

  // Network errors
  if (!response) {
    setError("root.serverError", {
      type: "server",
      message:
        "Unable to connect to the server. Check your internet connection and try again.",
    });

    return;
  }

  // Server errors
  if (response.status >= 500) {
    setError("root.serverError", {
      type: "server",
      message: "Something went wrong on our end. Please try again later.",
    });

    return;
  }

  // Authentication errors
  if (response.status === 401) {
    setError("root.serverError", {
      type: "server",
      message: "Your session has expired. Please sign in again.",
    });

    return;
  }

  // Permission errors
  if (response.status === 403) {
    setError("root.serverError", {
      type: "server",
      message: "You do not have permission to perform this action.",
    });

    return;
  }

  // DRF validation errors
  if (data && typeof data === "object" && !Array.isArray(data)) {
    const generalErrors = [];

    Object.entries(data).forEach(([field, messages]) => {
      const message = Array.isArray(messages)
        ? messages.filter((item) => typeof item === "string").join(" ")
        : typeof messages === "string"
          ? messages
          : "";

      if (!message) return;

      if (validFields.includes(field)) {
        setError(field, {
          type: "server",
          message,
        });
      } else if (["detail", "non_field_errors"].includes(field)) {
        generalErrors.push(message);
      } else {
        const fieldName = field
          .replace(/_/g, " ")
          .replace(/^./, (char) => char.toUpperCase());

        generalErrors.push(`${fieldName}: ${message}`);
      }
    });

    if (generalErrors.length > 0) {
      setError("root.serverError", {
        type: "server",
        message: generalErrors.join("\n"),
      });
    }

    if (
      generalErrors.length > 0 ||
      validFields.some((field) => Object.hasOwn(data, field))
    ) {
      return;
    }
  }

  // Fallback error
  setError("root.serverError", {
    type: "server",
    message: "Unable to complete your request. Please try again.",
  });
};
