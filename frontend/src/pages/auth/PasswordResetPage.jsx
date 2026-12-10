import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AuthField,
  AuthHeading,
  AuthLayout,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authService } from "../../services/authService.js";

export function PasswordResetPage() {
  const { key } = useParams();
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

    const result = await run(() => authService.resetPassword(key, password));
    if (!result) {
      return;
    }
    if (result.meta?.is_authenticated) {
      navigate("/account");
    } else {
      setNotice("Your password has been updated. Sign in with your new password.");
    }
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Choose a new password."
        description="Use a strong password you haven’t used on AjoBasket before."
      />
      <AuthNotice error>{error}</AuthNotice>
      <AuthNotice>{notice}</AuthNotice>
      {!notice && (
        <form className="auth-form" onSubmit={handleSubmit}>
          <AuthField
            autoComplete="new-password"
            id="new-password"
            label="New password"
            minLength={8}
            name="password"
            type="password"
          />
          <AuthField
            autoComplete="new-password"
            id="new-password-confirmation"
            label="Confirm new password"
            minLength={8}
            name="password-confirmation"
            type="password"
          />
          <button className="auth-submit ledger-button" disabled={busy} type="submit">
            {busy ? "Updating password…" : "Update password"}
          </button>
        </form>
      )}
      {notice && (
        <Link className="ledger-button auth-submit" to="/auth/login">
          Sign in
        </Link>
      )}
    </AuthLayout>
  );
}
