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
import { displayName, initials } from "../../utils/functions.js";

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

  const fullName = [user?.first_name, user?.last_name].filter(Boolean).join(" ");
  const avatarInitials = initials(displayName(user)) || "A";

  return (
    <div className="space-y-5">
      <DashboardPageHeading
        description="Review the personal and security details currently connected to your account."
        title="Profile & Settings"
      />

      <div className="grid items-start gap-5 md:grid-cols-[1.15fr_0.85fr]">
        <DashboardCard title="Personal information">
          <div className="flex items-center gap-4">
            <span
              aria-label="Profile initials"
              className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-[#c8d3c1] bg-dashboard-positive-soft text-lg font-bold text-dashboard-forest"
              role="img"
            >
              {avatarInitials}
            </span>
            <div className="min-w-0">
              <strong className="block break-words text-sm font-semibold text-dashboard-forest">
                {fullName || "Name not provided"}
              </strong>
              <p className="mt-1 text-[13px] text-dashboard-copy">
                No profile photo is stored on your account.
              </p>
            </div>
          </div>

          <dl className="my-5 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-dashboard-copy">First name</dt>
              <dd className="mt-1 break-words text-sm font-semibold text-dashboard-forest">
                {user?.first_name || "Not provided"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-dashboard-copy">Last name</dt>
              <dd className="mt-1 break-words text-sm font-semibold text-dashboard-forest">
                {user?.last_name || "Not provided"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-dashboard-copy">Email address</dt>
              <dd className="mt-1 break-words text-sm font-semibold text-dashboard-forest">
                {user?.email || "Not provided"}
              </dd>
            </div>
          </dl>

          <DashboardStatus status="neutral">Profile editing unavailable</DashboardStatus>
          <p className="mt-3 text-sm text-dashboard-copy">
            The current customer API returns these details for display but does not
            provide an update or profile photo endpoint.
          </p>
        </DashboardCard>

        <div className="grid gap-5">
          <DashboardCard title="Phone number">
            {phoneState.loading ? (
              <DashboardLoading label="Checking verified phone details…" />
            ) : phoneState.error ? (
              <p className="text-xs text-dashboard-alert" role="alert">
                {phoneState.error}
              </p>
            ) : (
              <p className="break-words text-sm font-semibold text-dashboard-forest">
                {phoneState.phone || "No verified phone number is available."}
              </p>
            )}
            <p className="mt-2 text-sm text-dashboard-copy">
              Phone details are read from the connected allauth account API.
            </p>
          </DashboardCard>

          <DashboardCard title="Account preferences">
            <p className="mb-3 text-sm text-dashboard-copy">
              Notification and fulfilment preferences are not provided by the
              current account API.
            </p>
            <DashboardStatus status="neutral">
              No preference controls available
            </DashboardStatus>
          </DashboardCard>
        </div>
      </div>

      <DashboardCard title="Password & security">
        <p className="text-sm text-dashboard-copy">
          Change your password for this AjoBasket account.
        </p>
        <p
          aria-live="polite"
          className="my-2 min-h-5 text-[13px] text-dashboard-positive"
          role="status"
        >
          {passwordNotice}
        </p>
        {error && (
          <p className="mb-3 text-xs text-dashboard-alert" role="alert">
            {error}
          </p>
        )}
        <form
          className="grid max-w-4xl items-end gap-4 sm:grid-cols-2"
          noValidate
          onSubmit={handleSubmit(submitPassword)}
        >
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
          <div className="justify-self-start">
            <DashboardButton disabled={busy} type="submit">
              {busy ? "Updating password…" : "Update password"}
            </DashboardButton>
          </div>
        </form>
      </DashboardCard>
    </div>
  );
}
