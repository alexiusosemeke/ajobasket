import { useState } from "react";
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

const verificationSchema = yup.object({
  code: yup.string().trim().required("Enter the verification code from your email."),
});

export function VerifyEmailPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const requestedReturnTo = searchParams.get("returnTo");
  const safeReturnTo = requestedReturnTo?.startsWith("/account") && !requestedReturnTo.startsWith("//")
    ? requestedReturnTo
    : "/account";
  const [notice, setNotice] = useState("");
  const [resendNotice, setResendNotice] = useState("");
  const { busy, error, run, setError } = useAuthAction();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(verificationSchema),
    mode: "onTouched",
  });

  async function submitCode(values) {
    setNotice("");
    setResendNotice("");
    const result = await run(() => authService.verifyEmail(values.code));
    if (!result) return;

    if (result.errors?.length) {
      setError(authErrorMessage({ response: { data: result } }));
      return;
    }

    if (result.meta?.is_authenticated) {
      navigate(safeReturnTo, { replace: true });
    } else {
      setNotice("Your email is confirmed. Sign in to continue to your account.");
    }
  }

  async function resendCode() {
    setResendNotice("");
    const result = await run(() => authService.resendEmailVerification());
    if (!result) return;

    if (result.errors?.length) {
      setError(authErrorMessage({ response: { data: result } }));
      return;
    }
    setResendNotice("If verification is still pending, a new code has been sent.");
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Enter your email code."
        description={
          email
            ? `We sent a verification code to ${email}. Enter it below to confirm your account.`
            : "Enter the verification code we sent to your email address."
        }
      />
      <AuthNotice error>{error}</AuthNotice>
      <AuthNotice>{notice}</AuthNotice>
      {notice ? (
        <Link className="ledger-button auth-submit" to="/auth/login">
          Sign in
        </Link>
      ) : (
        <form className="auth-form" noValidate onSubmit={handleSubmit(submitCode)}>
          <AuthField
            autoComplete="one-time-code"
            id="verification-code"
            inputMode="numeric"
            label="Verification code"
            name="code"
            error={errors.code?.message}
            {...register("code")}
          />
          <button className="auth-submit ledger-button" disabled={busy} type="submit">
            {busy ? "Confirming…" : "Confirm email address"}
          </button>
        </form>
      )}
      {!notice && (
        <div className="auth-form-meta auth-verification-resend">
          <button className="auth-text-button" disabled={busy} onClick={resendCode} type="button">
            Resend code
          </button>
        </div>
      )}
      <AuthNotice>{resendNotice}</AuthNotice>
    </AuthLayout>
  );
}
