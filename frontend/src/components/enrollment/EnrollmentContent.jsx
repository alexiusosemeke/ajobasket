import { formatDate, naira } from "../../utils/functions";
import { DashboardPageHeading } from "../dashboard/DashboardPageParts";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { Link, useNavigate } from "react-router-dom";
import { useCreateEnrollment } from "../../hooks/useEnrollments";
import { getApiErrors } from "../../utils/apiErrors";
import { useToast } from "../../hooks/useToast";

// Validation schema
const enrollmentSchema = yup.object({
  phone_number: yup
    .string()
    .trim()
    .required("Phone number is required")
    .transform((value) => (value ? value.replace(/\s+/g, "") : value))
    .matches(/^(0|\+234)\d{10}$/, {
      message:
        "Enter a valid Nigerian phone number (e.g., 08012345678 or +2348012345678)",
      excludeEmptyString: true,
    }),

  collection_method: yup
    .string()
    .oneOf(["pickup", "delivery"], "Please select a valid collection method")
    .required("Collection method is required"),

  delivery_address: yup
    .string()
    .trim()
    .when("collection_method", {
      is: "delivery",

      then: (schema) =>
        schema
          .required("Delivery address is required")
          .min(10, "Please enter a complete delivery address"),

      otherwise: (schema) => schema.notRequired().strip(),
    }),

  accepted_terms: yup
    .boolean()
    .oneOf([true], "Please accept the enrolment terms")
    .required("Please accept the enrolment terms"),
});

// Reusable validation error component
const FieldError = ({ error }) => {
  if (!error) return null;

  return (
    <p role="alert" className="mt-2 text-xs font-medium text-red-600">
      {error.message}
    </p>
  );
};

// Collection options
const collectionOptions = [
  {
    value: "pickup",
    title: "Self pickup",
    description:
      "Collect your basket from a designated AjoBasket pickup location.",
  },
  {
    value: "delivery",
    title: "Home delivery",
    description: "Have your basket delivered to your preferred address.",
  },
];

const EnrollmentContent = ({ packageItem, selectedCycle }) => {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    resolver: yupResolver(enrollmentSchema),

    mode: "onChange",

    defaultValues: {
      phone_number: "",
      collection_method: "pickup",
      delivery_address: "",
      accepted_terms: false,
    },
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const collectionMethod = watch("collection_method");

  const duration = selectedCycle.duration_in_months;

  const durationLabel = `${duration} ${duration === 1 ? "month" : "months"}`;

  const enrollmentOpen = selectedCycle.is_enrollment_open;

  const toast = useToast();

  const navigate = useNavigate();

  const { mutateAsync: enroll, isPending } = useCreateEnrollment();

  const onSubmit = async (data) => {
    clearErrors();

    if (!enrollmentOpen) {
      toast.error(
        "Enrolment unavailable",
        "This contribution cycle is no longer open.",
      );

      return;
    }

    const enrollmentData = {
      ...data,
      package_cycle: selectedCycle.id,
    };

    try {
      const enrollment = await enroll(enrollmentData);

      toast.success(
        "Enrolment successful",
        `You have successfully enrolled in ${packageItem.name}.`,
      );

      navigate(`/account/enrollments/${enrollment.id}`);
    } catch (error) {
      const { fieldErrors, message } = getApiErrors(error);

      const validFields = [
        "phone_number",
        "collection_method",
        "delivery_address",
        "accepted_terms",
      ];

      Object.entries(fieldErrors).forEach(([field, message]) => {
        if (validFields.includes(field)) {
          setError(field, {
            type: "server",
            message,
          });
        }
      });

      toast.error("Enrolment unsuccessful", message);
    }
  };

  // Reusable styles
  const inputClass =
    "mt-2 w-full rounded-xl border border-[#e3e1d4] bg-white px-4 py-3 text-sm text-dashboard-forest outline-none transition focus:border-dashboard-forest focus:ring-2 focus:ring-dashboard-forest/10";

  const cardClass =
    "rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-6 sm:p-8";

  // Enrolment summary
  const summaryRows = [
    {
      label: "Package value",
      value: naira.format(selectedCycle.price),
    },
    {
      label: "Payment frequency",
      value: "Monthly",
    },
    {
      label: "Total instalments",
      value: duration,
    },
    {
      label: "Start date",
      value: formatDate(selectedCycle.start_date),
    },
    {
      label: "End date",
      value: formatDate(selectedCycle.end_date),
    },
    {
      label: "Collection method",
      value: collectionMethod === "pickup" ? "Self pickup" : "Home delivery",
    },
  ];

  const contributionTerms = [
    `Your monthly contribution is ${naira.format(
      selectedCycle.monthly_contribution,
    )}.`,

    `Your contribution cycle runs for ${durationLabel}.`,

    `Your cycle ends on ${formatDate(selectedCycle.end_date)}.`,
  ];

  return (
    <div className="space-y-6">
      {/* Back navigation */}
      <Link
        to={`/account/packages/${packageItem.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-dashboard-copy transition hover:text-dashboard-forest"
      >
        &larr; Back to package details
      </Link>

      {/* Page heading */}
      <DashboardPageHeading
        title="Complete your enrolment"
        description="You're one step closer to securing your next food basket."
      />

      {/* Enrolment steps */}
      <div className="flex items-center gap-2 rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-4 sm:gap-3 sm:p-6">
        {["Select package", "Enrolment", "Confirmation"].map((step, index) => (
          <div
            key={step}
            className="flex min-w-0 flex-1 items-center gap-2"
            aria-current={index === 1 ? "step" : undefined}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                index <= 1
                  ? "bg-dashboard-forest text-white"
                  : "bg-[#eeede5] text-dashboard-copy"
              }`}
            >
              {index === 0 ? "✓" : index + 1}
            </span>

            <span
              className={`text-[10px] sm:text-sm ${
                index === 1
                  ? "font-semibold text-dashboard-forest"
                  : "text-dashboard-copy"
              }`}
            >
              {step}
            </span>

            {index < 2 && (
              <div className="hidden h-px flex-1 bg-[#e3e1d4] sm:block" />
            )}
          </div>
        ))}
      </div>

      {/* Enrolment form */}
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr]"
      >
        {/* Left column */}
        <div className="space-y-6">
          {/* Contact information */}
          <section className={cardClass}>
            <h2 className="font-display text-xl font-semibold text-dashboard-forest">
              Contact information
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-dashboard-copy">
              Provide a reachable phone number for updates concerning your
              contribution and basket collection.
            </p>

            <div className="mt-6">
              <label
                htmlFor="phone_number"
                className="text-sm font-medium text-dashboard-forest"
              >
                Phone number
                <span className="ml-1 text-red-500">*</span>
              </label>

              <input
                id="phone_number"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+2348012345678"
                maxLength={14}
                {...register("phone_number")}
                aria-invalid={!!errors.phone_number}
                aria-required="true"
                className={`${inputClass} ${
                  errors.phone_number
                    ? "border-red-500 focus:border-red-500"
                    : ""
                }`}
              />

              <FieldError error={errors.phone_number} />
            </div>
          </section>

          {/* Collection preference */}
          <section className={cardClass}>
            <h2 className="font-display text-xl font-semibold text-dashboard-forest">
              Basket collection
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-dashboard-copy">
              Choose how you would prefer to receive your food basket at the end
              of your contribution cycle.
            </p>

            <fieldset className="mt-6 space-y-3">
              <legend className="sr-only">Collection method</legend>

              {collectionOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition ${
                    collectionMethod === option.value
                      ? "border-dashboard-forest bg-dashboard-forest/5"
                      : "border-[#e3e1d4] hover:border-dashboard-forest/40"
                  }`}
                >
                  <input
                    type="radio"
                    value={option.value}
                    {...register("collection_method")}
                    className="mt-1 h-4 w-4 shrink-0 accent-dashboard-forest"
                  />

                  <div className="flex-1">
                    <p className="font-semibold text-dashboard-forest">
                      {option.title}
                    </p>

                    <p className="mt-1 text-sm leading-relaxed text-dashboard-copy">
                      {option.description}
                    </p>
                  </div>
                </label>
              ))}

              <FieldError error={errors.collection_method} />
            </fieldset>

            {/* Conditional delivery address */}
            {collectionMethod === "delivery" && (
              <div className="mt-6">
                <label
                  htmlFor="delivery_address"
                  className="text-sm font-medium text-dashboard-forest"
                >
                  Delivery address
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <textarea
                  id="delivery_address"
                  rows={4}
                  autoComplete="street-address"
                  placeholder="Enter your complete delivery address"
                  {...register("delivery_address")}
                  aria-invalid={!!errors.delivery_address}
                  aria-required="true"
                  className={`${inputClass} resize-y ${
                    errors.delivery_address
                      ? "border-red-500 focus:border-red-500"
                      : ""
                  }`}
                />

                <FieldError error={errors.delivery_address} />
              </div>
            )}
          </section>

          {/* Contribution commitment */}
          <section className={cardClass}>
            <h2 className="font-display text-xl font-semibold text-dashboard-forest">
              Your contribution commitment
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-dashboard-copy">
              Please review your contribution plan before confirming your
              enrolment.
            </p>

            <div className="mt-5 space-y-4 rounded-xl bg-[#f4f3ec] p-4">
              {contributionTerms.map((term) => (
                <div key={term} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="font-semibold text-dashboard-forest"
                  >
                    ✓
                  </span>

                  <p className="text-sm leading-relaxed text-dashboard-copy">
                    {term}
                  </p>
                </div>
              ))}
            </div>

            {/* Terms and conditions */}
            <div className="mt-6">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  {...register("accepted_terms")}
                  aria-invalid={!!errors.accepted_terms}
                  aria-required="true"
                  className="mt-1 h-4 w-4 shrink-0 accent-dashboard-forest"
                />

                <span className="text-sm leading-relaxed text-dashboard-copy">
                  I have reviewed my contribution plan and agree to AjoBasket's
                  enrolment terms and conditions.
                </span>
              </label>

              <FieldError error={errors.accepted_terms} />
            </div>
          </section>
        </div>

        {/* Right column: Enrolment summary */}
        <aside className="h-fit overflow-hidden rounded-2xl bg-dashboard-forest text-dashboard-cream lg:sticky lg:top-6">
          <div className="p-6 sm:p-8">
            {/* Summary heading */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium uppercase tracking-widest text-white/60">
                Enrolment summary
              </p>

              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
                <span
                  className={`h-2 w-2 rounded-full ${
                    enrollmentOpen ? "bg-green-400" : "bg-amber-400"
                  }`}
                />

                {enrollmentOpen ? "Enrolment open" : "Enrolment closed"}
              </span>
            </div>

            {/* Package image */}
            {packageItem.package_image && (
              <img
                src={packageItem.package_image}
                alt={packageItem.name}
                className="mt-5 h-44 w-full rounded-xl bg-white/5 object-cover"
              />
            )}

            {/* Package details */}
            <h2 className="font-display mt-5 text-2xl font-semibold">
              {packageItem.name}
            </h2>

            <p className="mt-1 text-sm text-white/65">{selectedCycle.name}</p>

            {/* Monthly contribution */}
            <div className="mt-6 border-t border-white/15 pt-6">
              <p className="text-sm text-white/65">Monthly contribution</p>

              <p className="font-display mt-2 break-words text-4xl font-semibold tracking-tight sm:text-5xl">
                {naira.format(selectedCycle.monthly_contribution)}
              </p>

              <p className="mt-2 text-sm text-white/65">
                Every month for {durationLabel}
              </p>
            </div>

            {/* Contribution indicators */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between text-xs text-white/60">
                <span>Contribution journey</span>

                <span>
                  {duration} {duration === 1 ? "payment" : "payments"}
                </span>
              </div>

              <div aria-hidden="true" className="flex gap-1.5">
                {Array.from({
                  length: Math.min(duration, 12),
                }).map((_, index) => (
                  <span
                    key={index}
                    className="h-8 flex-1 rounded-md border border-dashed border-white/25 bg-white/5"
                  />
                ))}
              </div>
            </div>

            {/* Summary breakdown */}
            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm">
              {summaryRows.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <dt className="text-white/65">{label}</dt>

                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Enrolment deadline */}
            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-medium text-white/80">
                Enrolment deadline
              </p>

              <p className="mt-1 text-sm font-semibold">
                {formatDate(selectedCycle.enrollment_closes_at)}
              </p>
            </div>

            {/* Payment information */}
            <div className="mt-4 rounded-xl bg-white/5 p-4">
              <p className="text-xs leading-relaxed text-white/65">
                No payment is required on this page. Your contribution schedule
                will be available after completing your enrolment.
              </p>
            </div>

            {errors.root?.serverError && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-400/30 bg-red-500/10 p-4"
              >
                <p className="text-sm font-semibold text-red-200">
                  Enrolment unsuccessful
                </p>

                <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-red-100">
                  {errors.root.serverError.message}
                </p>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={
                !isValid || isSubmitting || isPending || !enrollmentOpen
              }
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-dashboard-harvest px-5 py-4 text-sm font-semibold text-dashboard-forest transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {(isPending || isSubmitting) && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-dashboard-forest/30 border-t-dashboard-forest" />
              )}

              {!enrollmentOpen
                ? "Enrolment unavailable"
                : isPending || isSubmitting
                  ? "Confirming enrolment..."
                  : "Confirm enrolment"}
            </button>

            {/* Form status */}
            <p className="mt-3 text-center text-xs leading-relaxed text-white/60">
              {!enrollmentOpen
                ? "This contribution cycle is no longer accepting enrolments."
                : !isValid
                  ? "Complete all required fields to continue."
                  : "Please ensure all your information is correct before proceeding."}
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default EnrollmentContent;
