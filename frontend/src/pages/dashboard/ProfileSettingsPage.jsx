import { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useOutletContext } from "react-router-dom";
import * as yup from "yup";
import {
  DashboardButton,
  DashboardCard,
  DashboardInput,
  DashboardStatus,
} from "../../components/dashboard/DashboardPrimitives.jsx";
import {
  DashboardLoading,
  DashboardPageHeading,
} from "../../components/dashboard/DashboardPageParts.jsx";
import { authErrorMessage, authService } from "../../services/authService.js";
import { useAuthAction } from "../../hooks/useAuthAction.js";

const passwordSchema = yup.object({
  currentPassword: yup.string().required("Enter your current password."),
  newPassword: yup
    .string()
    .min(8, "Use at least 8 characters.")
    .required("Enter a new password."),
  confirmPassword: yup
    .string()
    .required("Confirm your new password.")
    .oneOf([yup.ref("newPassword")], "The passwords don’t match."),
});

function initials(user) {
  const name = [user?.first_name, user?.last_name].filter(Boolean);
  return name.length
    ? name.map((part) => part.charAt(0).toUpperCase()).join("")
    : (user?.email?.charAt(0).toUpperCase() || "A");
}

export function ProfileSettingsPage() {
  const { user } = useOutletContext();
  const [phoneState, setPhoneState] = useState({ loading: true, phone: "", error: "" });
  const [passwordNotice, setPasswordNotice] = useState("");
  const { busy, error, run, setError } = useAuthAction();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(passwordSchema), mode: "onTouched" });

  useEffect(() => {
    let active = true;
    authService
      .getPhoneNumbers()
      .then((response) => {
        const entries = Array.isArray(response?.data) ? response.data : [];
        const verified = entries.find((entry) => entry.verified);
        if (active) {
          setPhoneState({ loading: false, phone: verified?.phone || "", error: "" });
        }
      })
      .catch((requestError) => {
        if (active) {
          setPhoneState({
            loading: false,
            phone: "",
            error: authErrorMessage(requestError),
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function submitPassword(values) {
    setPasswordNotice("");
    const result = await run(() =>
      authService.changePassword(values.currentPassword, values.newPassword),
    );
    if (!result) return;
    if (result.errors?.length) {
      setError(authErrorMessage({ response: { data: result } }));
      return;
    }
    setPasswordNotice("Your password has been updated.");
    reset();
  }

  return (
    <div className="dashboard-page">
      <DashboardPageHeading
        description="Review the personal and security details currently connected to your account."
        title="Profile & Settings"
      />

      <div className="dashboard-profile-grid">
        <DashboardCard className="dashboard-profile-identity" title="Personal information">
          <div className="dashboard-profile-picture-row">
            <span aria-label="Profile initials" className="dashboard-profile-picture" role="img">
              {initials(user)}
            </span>
            <div>
              <strong>{[user?.first_name, user?.last_name].filter(Boolean).join(" ") || "Name not provided"}</strong>
              <p className="dashboard-muted">No profile photo is stored on your account.</p>
            </div>
          </div>
          <dl className="dashboard-profile-list">
            <div>
              <dt className="dashboard-muted">First name</dt>
              <dd className="dashboard-profile-value">{user?.first_name || "Not provided"}</dd>
            </div>
            <div>
              <dt className="dashboard-muted">Last name</dt>
              <dd className="dashboard-profile-value">{user?.last_name || "Not provided"}</dd>
            </div>
            <div>
              <dt className="dashboard-muted">Email address</dt>
              <dd className="dashboard-profile-value">{user?.email || "Not provided"}</dd>
            </div>
          </dl>
          <DashboardStatus status="neutral">Profile editing unavailable</DashboardStatus>
          <p className="dashboard-muted">
            The current customer API returns these details for display but does not
            provide an update or profile photo endpoint.
          </p>
        </DashboardCard>

        <div className="dashboard-profile-side-stack">
          <DashboardCard title="Phone number">
            {phoneState.loading ? (
              <DashboardLoading label="Checking verified phone details…" />
            ) : phoneState.error ? (
              <p className="dashboard-field-error" role="alert">{phoneState.error}</p>
            ) : (
              <p className="dashboard-profile-value">
                {phoneState.phone || "No verified phone number is available."}
              </p>
            )}
            <p className="dashboard-muted">
              Phone details are read from the connected allauth account API.
            </p>
          </DashboardCard>

          <DashboardCard title="Account preferences">
            <p className="dashboard-muted">
              Notification and fulfilment preferences are not provided by the
              current account API.
            </p>
            <DashboardStatus status="neutral">No preference controls available</DashboardStatus>
          </DashboardCard>
        </div>
      </div>

      <DashboardCard className="dashboard-password-card" title="Password & security">
        <p className="dashboard-muted">
          Change your password for this AjoBasket account.
        </p>
        <p aria-live="polite" className="dashboard-password-success" role="status">
          {passwordNotice}
        </p>
        <p className="dashboard-field-error" role="alert">{error}</p>
        <form className="dashboard-password-form" noValidate onSubmit={handleSubmit(submitPassword)}>
          <DashboardInput
            autoComplete="current-password"
            error={errors.currentPassword?.message}
            id="current-password"
            label="Current password"
            type="password"
            {...register("currentPassword")}
          />
          <DashboardInput
            autoComplete="new-password"
            error={errors.newPassword?.message}
            id="new-password"
            label="New password"
            type="password"
            {...register("newPassword")}
          />
          <DashboardInput
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            id="confirm-password"
            label="Confirm new password"
            type="password"
            {...register("confirmPassword")}
          />
          <DashboardButton disabled={busy} type="submit">
            {busy ? "Updating password…" : "Update password"}
          </DashboardButton>
        </form>
      </DashboardCard>
    </div>
  );
}
