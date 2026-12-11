import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import * as yup from "yup";
import {
  AuthField,
  AuthHeading,
  AuthLayout,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authErrorMessage, authService } from "../../services/authService.js";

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
  const { busy, error, run, setError } = useAuthAction();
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
    if (result.errors?.length) {
      setError(authErrorMessage({ response: { data: result } }));
      return;
    }
    const requestedReturnTo = searchParams.get("returnTo");
    const safeReturnTo = requestedReturnTo?.startsWith("/account") && !requestedReturnTo.startsWith("//")
      ? requestedReturnTo
      : "/account";

    if (result.meta?.is_authenticated) {
      navigate(safeReturnTo, { replace: true });
    } else {
      const verificationPending = result.data?.flows?.some(
        (flow) => flow.id === "verify_email" && flow.is_pending,
      );
      if (verificationPending) {
        navigate(
          `/auth/verify-email?email=${encodeURIComponent(values.email)}&returnTo=${encodeURIComponent(safeReturnTo)}`,
          { replace: true },
        );
      } else {
        setError("We couldn't complete sign-in. Please check your details and try again.");
      }
    }
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Welcome back."
        description="Sign in to pick up where your household plans left off."
      />
      <AuthNotice error>{error}</AuthNotice>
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
          error={errors.password?.message}
          {...register("password")}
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
