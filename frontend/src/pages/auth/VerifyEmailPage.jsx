import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AuthHeading,
  AuthLayout,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authService } from "../../services/authService.js";

export function VerifyEmailPage() {
  const { key } = useParams();
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");
  const { busy, error, run } = useAuthAction();

  async function handleVerify() {
    setNotice("");
    const result = await run(() => authService.verifyEmail(key));
    if (!result) {
      return;
    }
    if (result.meta?.is_authenticated) {
      navigate("/account");
    } else {
      setNotice("Your email is confirmed. You can now sign in.");
    }
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Confirm your email."
        description="This helps keep your AjoBasket account secure."
      />
      <AuthNotice error>{error}</AuthNotice>
      <AuthNotice>{notice}</AuthNotice>
      {!notice && (
        <button
          className="auth-submit ledger-button"
          disabled={busy}
          onClick={handleVerify}
          type="button"
        >
          {busy ? "Confirming…" : "Confirm email address"}
        </button>
      )}
      {notice && (
        <Link className="ledger-button auth-submit" to="/auth/login">
          Sign in
        </Link>
      )}
    </AuthLayout>
  );
}
