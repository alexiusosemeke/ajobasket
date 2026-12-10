import { useNavigate, Navigate } from "react-router-dom";
import {
  AuthHeading,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { useCurrentUser } from "../../hooks/useCurrentUser.js";
import { authService } from "../../services/authService.js";

export function AccountPage() {
  const navigate = useNavigate();
  const { user, error: loadError, loading } = useCurrentUser();
  const { busy, error: actionError, run } = useAuthAction();
  const error = loadError || actionError;

  async function handleSignOut() {
    const result = await run(() => authService.signOut());
    if (result) {
      navigate("/");
    }
  }

  if (loading) {
    return <p className="auth-account-status">Loading your account…</p>;
  }
  if (!user && !error) {
    return <Navigate replace to="/auth/login" />;
  }

  return (
    <section className="auth-account site-container">
      <AuthHeading
        title={user ? `Hello, ${user.first_name || "there"}.` : "Your account"}
        description="Your account details are ready when you need them."
      />
      <AuthNotice error>{error}</AuthNotice>
      {user && (
        <dl className="auth-account-details">
          <div>
            <dt>Name</dt>
            <dd>{`${user.first_name} ${user.last_name}`.trim() || "Not set"}</dd>
          </div>
          <div>
            <dt>Email address</dt>
            <dd>{user.email}</dd>
          </div>
        </dl>
      )}
      {user && (
        <button
          className="ledger-button"
          disabled={busy}
          onClick={handleSignOut}
          type="button"
        >
          {busy ? "Signing out…" : "Sign out"}
        </button>
      )}
    </section>
  );
}
