import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import {
  AuthField,
  AuthHeading,
  AuthLayout,
  AuthNotice,
} from "../../components/auth/AuthLayout.jsx";
import { useAuthAction } from "../../hooks/useAuthAction.js";
import { authErrorMessage, authService } from "../../services/authService.js";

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
  const { busy, error, run, setError } = useAuthAction();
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
    if (result.errors?.length) {
      setError(authErrorMessage({ response: { data: result } }));
      return;
    }
    if (result.meta?.is_authenticated) {
      navigate("/account");
    } else {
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
      <AuthNotice error>{error}</AuthNotice>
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
          error={errors["password-confirmation"]?.message}
          {...register("password-confirmation")}
        />
        <button className="auth-submit ledger-button" disabled={busy} type="submit">
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/auth/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
