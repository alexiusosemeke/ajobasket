import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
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

const signupSchema = yup.object({
  first_name: yup.string().trim().required("Enter your first name."),
  last_name: yup.string().trim().required("Enter your last name."),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address.")
    .required("Enter your email address."),
  password: yup
    .string()
    .min(8, "Use at least 8 characters.")
    .required("Create a password."),
  "password-confirmation": yup
    .string()
    .required("Confirm your password.")
    .oneOf([yup.ref("password")], "The passwords don’t match."),
});

export function SignupPage() {
  const navigate = useNavigate();
  const { busy, run } = useAuthAction({ toastErrors: true });
  const { showToast } = useAuthToast();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signupSchema),
    mode: "onTouched",
  });

  async function submitSignup(values) {
    const result = await run(() =>
      authService.signUp({
        firstName: values.first_name,
        lastName: values.last_name,
        email: values.email,
        password: values.password,
      }),
    );
    if (!result) {
      return;
    }
    if (result.httpStatus === 409) {
      let currentUser;
      try {
        currentUser = await authService.getCurrentUser();
      } catch {
        showToast({ title: "Couldn't check your session", description: "Please try creating your account again.", tone: "error" });
        return;
      }
      if (currentUser) {
        setUser(currentUser);
        showToast({ title: "You’re already signed in", description: "Taking you to your AjoBasket account.", tone: "success" });
        navigate("/account", { replace: true });
      } else {
        showToast({ title: "Unable to create account", description: authErrorMessage({ response: { status: 409 } }), tone: "error" });
      }
      return;
    }
    if (result.errors?.length) {
      showToast({ title: "Unable to create account", description: authErrorMessage({ response: { data: result } }), tone: "error" });
      return;
    }
    if (result.meta?.is_authenticated) {
      showToast({ title: "Account created", description: "Welcome to AjoBasket.", tone: "success" });
      navigate("/account");
    } else {
      showToast({ title: "Check your email", description: "We sent you a verification code to finish creating your account.", tone: "success" });
      navigate(
        `/auth/verify-email?email=${encodeURIComponent(values.email)}`,
      );
    }
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Start with a plan."
        description="Create an account to plan ahead for the food your household needs."
      />
      <form className="auth-form" noValidate onSubmit={handleSubmit(submitSignup)}>
        <div className="auth-name-fields">
          <AuthField
            autoComplete="given-name"
            id="signup-first-name"
            label="First name"
            name="first_name"
            error={errors.first_name?.message}
            {...register("first_name")}
          />
          <AuthField
            autoComplete="family-name"
            id="signup-last-name"
            label="Last name"
            name="last_name"
            error={errors.last_name?.message}
            {...register("last_name")}
          />
        </div>
        <AuthField
          autoComplete="email"
          id="signup-email"
          label="Email address"
          name="email"
          type="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <AuthField
          autoComplete="new-password"
          id="signup-password"
          label="Password"
          minLength={8}
          name="password"
          type="password"
          toggleVisibility
          error={errors.password?.message}
          {...register("password")}
        />
        <AuthField
          autoComplete="new-password"
          id="signup-password-confirmation"
          label="Confirm password"
          minLength={8}
          name="password-confirmation"
          type="password"
          toggleVisibility
          error={errors["password-confirmation"]?.message}
          {...register("password-confirmation")}
        />
        <button aria-busy={busy} className="auth-submit ledger-button" disabled={busy} type="submit">
          {busy ? <><span className="auth-submit-spinner" aria-hidden="true" /> Creating account…</> : "Create account"}
        </button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/auth/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
