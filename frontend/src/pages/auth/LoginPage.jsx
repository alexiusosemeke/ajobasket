import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  AuthField,
  AuthHeading,
  AuthLayout,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authService } from "../../services/authService.js";

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [notice, setNotice] = useState("");
  const { busy, error, run } = useAuthAction();

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const result = await run(() =>
      authService.signIn(formData.get("email"), formData.get("password")),
    );

    if (!result) {
      return;
    }
    if (result.meta?.is_authenticated) {
      const returnTo = searchParams.get("returnTo");
      const safeReturnTo = returnTo?.startsWith("/account") && !returnTo.startsWith("//")
        ? returnTo
        : "/account";
      navigate(safeReturnTo, { replace: true });
    } else {
      setNotice(
        "Your email still needs confirmation. Follow the link we sent to your inbox, then sign in.",
      );
    }
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Welcome back."
        description="Sign in to pick up where your household plans left off."
      />
      <AuthNotice error>{error}</AuthNotice>
      <AuthNotice>{notice}</AuthNotice>
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthField
          autoComplete="email"
          id="login-email"
          label="Email address"
          name="email"
          type="email"
        />
        <AuthField
          autoComplete="current-password"
          id="login-password"
          label="Password"
          name="password"
          type="password"
        />
        <div className="auth-form-meta">
          <Link to="/auth/password/reset">Forgot password?</Link>
        </div>
        <button className="auth-submit ledger-button" disabled={busy} type="submit">
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="auth-switch">
        New to AjoBasket? <Link to="/auth/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
