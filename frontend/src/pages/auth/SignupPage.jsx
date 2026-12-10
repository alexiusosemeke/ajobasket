import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AuthField,
  AuthHeading,
  AuthLayout,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authService } from "../../services/authService.js";

export function SignupPage() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");
  const { busy, error, run, setError } = useAuthAction();

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");

    if (password !== formData.get("password-confirmation")) {
      setError("The passwords don’t match.");
      return;
    }

    const result = await run(() =>
      authService.signUp({
        firstName: formData.get("first_name"),
        lastName: formData.get("last_name"),
        email: formData.get("email"),
        password,
      }),
    );
    if (!result) {
      return;
    }
    if (result.meta?.is_authenticated) {
      navigate("/account");
    } else {
      setNotice(
        "Your account is ready. Check your email for a confirmation link before signing in.",
      );
    }
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Start with a plan."
        description="Create an account to plan ahead for the food your household needs."
      />
      <AuthNotice error>{error}</AuthNotice>
      <AuthNotice>{notice}</AuthNotice>
      {!notice && (
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-name-fields">
            <AuthField
              autoComplete="given-name"
              id="signup-first-name"
              label="First name"
              name="first_name"
            />
            <AuthField
              autoComplete="family-name"
              id="signup-last-name"
              label="Last name"
              name="last_name"
            />
          </div>
          <AuthField
            autoComplete="email"
            id="signup-email"
            label="Email address"
            name="email"
            type="email"
          />
          <AuthField
            autoComplete="new-password"
            id="signup-password"
            label="Password"
            minLength={8}
            name="password"
            type="password"
          />
          <AuthField
            autoComplete="new-password"
            id="signup-password-confirmation"
            label="Confirm password"
            minLength={8}
            name="password-confirmation"
            type="password"
          />
          <button className="auth-submit ledger-button" disabled={busy} type="submit">
            {busy ? "Creating account…" : "Create account"}
          </button>
        </form>
      )}
      <p className="auth-switch">
        Already have an account? <Link to="/auth/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
