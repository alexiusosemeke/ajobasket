import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AuthField,
  AuthHeading,
  AuthLayout,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authService } from "../../services/authService.js";

export function PasswordResetRequestPage() {
  const [notice, setNotice] = useState("");
  const { busy, error, run } = useAuthAction();

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const result = await run(() =>
      authService.requestPasswordReset(formData.get("email")),
    );
    if (result) {
      setNotice(
        "If there’s an account for that email, a password reset link is on its way.",
      );
    }
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Reset your password."
        description="Enter the email address on your account and we’ll send a reset link."
      />
      <AuthNotice error>{error}</AuthNotice>
      <AuthNotice>{notice}</AuthNotice>
      {!notice && (
        <form className="auth-form" onSubmit={handleSubmit}>
          <AuthField
            autoComplete="email"
            id="reset-email"
            label="Email address"
            name="email"
            type="email"
          />
          <button className="auth-submit ledger-button" disabled={busy} type="submit">
            {busy ? "Sending link…" : "Send reset link"}
          </button>
        </form>
      )}
      <p className="auth-switch">
        Remember your password? <Link to="/auth/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
