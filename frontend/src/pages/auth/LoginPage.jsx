import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import * as yup from "yup";
import {
  AuthField,
  AuthHeading,
  AuthLayout,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authErrorMessage, authService } from "../../services/authService.js";
import { useAuthToast } from "../../hooks/useAuthToast.js";
import { useAuth } from "../../hooks/useAuth.js";

const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address.")
    .required("Enter your email address."),
  password: yup.string().required("Enter your password."),
});

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { busy, run } = useAuthAction({ toastErrors: true });
  const { showToast } = useAuthToast();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onTouched",
  });

  async function submitLogin(values) {
    const result = await run(() =>
      authService.signIn(values.email, values.password),
    );

    if (!result) {
      return;
    }
    if (result.httpStatus === 409) {
      let currentUser;
      try {
        currentUser = await authService.getCurrentUser();
      } catch {
        showToast({ title: "Couldn't check your session", description: "Please try signing in again.", tone: "error" });
        return;
      }
      if (currentUser) {
        setUser(currentUser);
        showToast({ title: "You’re already signed in", description: "Taking you to your AjoBasket account.", tone: "success" });
        navigate("/account", { replace: true });
      } else {
        showToast({ title: "Unable to sign in", description: authErrorMessage({ response: { status: 409 } }), tone: "error" });
      }
      return;
    }
    if (result.errors?.length) {
      showToast({ title: "Unable to sign in", description: authErrorMessage({ response: { data: result } }), tone: "error" });
      return;
    }
    const requestedReturnTo = searchParams.get("returnTo");
    const safeReturnTo = requestedReturnTo?.startsWith("/account") && !requestedReturnTo.startsWith("//")
      ? requestedReturnTo
      : "/account";

    if (result.meta?.is_authenticated) {
      showToast({ title: "Welcome back", description: "You’re signed in to AjoBasket.", tone: "success" });
      navigate(safeReturnTo, { replace: true });
    } else {
      const verificationPending = result.data?.flows?.some(
        (flow) => flow.id === "verify_email" && flow.is_pending,
      );
      if (verificationPending) {
        showToast({ title: "Check your email", description: "We sent a verification code to complete sign in.", tone: "success" });
        navigate(
          `/auth/verify-email?email=${encodeURIComponent(values.email)}&returnTo=${encodeURIComponent(safeReturnTo)}`,
          { replace: true },
        );
      } else {
        showToast({ title: "Unable to sign in", description: "We couldn't complete sign-in. Please check your details and try again.", tone: "error" });
      }
    }
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Welcome back."
        description="Sign in to pick up where your household plans left off."
      />
      <form className="auth-form" noValidate onSubmit={handleSubmit(submitLogin)}>
        <AuthField
          autoComplete="email"
          id="login-email"
          label="Email address"
          name="email"
          type="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <AuthField
          autoComplete="current-password"
          id="login-password"
          label="Password"
          name="password"
          type="password"
          toggleVisibility
          error={errors.password?.message}
          {...register("password")}
        />
        <div className="auth-form-meta">
          <Link to="/auth/password/reset">Forgot password?</Link>
        </div>
        <button aria-busy={busy} className="auth-submit ledger-button" disabled={busy} type="submit">
          {busy ? <><span className="auth-submit-spinner" aria-hidden="true" /> Signing in…</> : "Sign in"}
        </button>
      </form>
      <p className="auth-switch">
        New to AjoBasket? <Link to="/auth/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
