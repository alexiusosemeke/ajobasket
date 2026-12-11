import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AuthField,
  AuthHeading,
  AuthLayout,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authErrorMessage, authService } from "../../services/authService.js";

export function PasswordResetPage() {
  const { key } = useParams();
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");
  const [keyCheck, setKeyCheck] = useState({ key, checking: true, error: "" });
  const { busy, error, run, setError } = useAuthAction();

  const checkingKey = keyCheck.key !== key || keyCheck.checking;
  const keyError = keyCheck.key === key ? keyCheck.error : "";

  useEffect(() => {
    let active = true;
    authService
      .getPasswordResetInfo(key)
      .then(() => {
        if (active) setKeyCheck({ key, checking: false, error: "" });
      })
      .catch((requestError) => {
        if (active) {
          setKeyCheck({
            key,
            checking: false,
            error: authErrorMessage(requestError),
          });
        }
      });

    return () => {
      active = false;
    };
  }, [key]);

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
      {checkingKey && <AuthNotice>Checking your reset link…</AuthNotice>}
      <AuthNotice error>{keyError || error}</AuthNotice>
      <AuthNotice>{notice}</AuthNotice>
      {!checkingKey && !keyError && !notice && (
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
      {(notice || keyError) && (
        <Link className="ledger-button auth-submit" to="/auth/login">
          Sign in
        </Link>
      )}
    </AuthLayout>
  );
}
