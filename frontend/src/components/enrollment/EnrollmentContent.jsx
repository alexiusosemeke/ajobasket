import { useState } from "react";
import { formatDate, naira } from "../../utils/functions";
import { DashboardPageHeading } from "../dashboard/DashboardPageParts";
import { Link } from "react-router-dom";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

const EnrollmentContent = ({ packageItem, selectedCycle }) => {
  const schema = yup.object({
    phone: yup
      .string()
      .matches(/^\d{10,11}$/, "Enter a valid phone number")
      .required("Phone number is required"),
    collection_method: yup
      .string()
      .oneOf(["pickup", "delivery"], "Please select a valid collection method")
      .default("pickup")
      .required("Collection method is required"),
    delivery_address: yup.string().when("collection_method", {
      is: "delivery",
      then: (schema) =>
        schema
          .delivery_address("Invalid address")
          .required("Delivery address is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    accepted_terms: yup
      .boolean()
      .isTrue("Please accept terms")
      .required("Please accept terms"),
  });
  const [formData, setFormData] = useState({
    phone: "",
    collection_method: "pickup",
    delivery_address: "",
    accepted_terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const canSubmit =
    formData.accepted_terms &&
    formData.phone.trim() !== "" &&
    (formData.collection_method === "pickup" ||
      formData.delivery_address.trim() !== "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!canSubmit) return;

    const enrollmentData = {
      package_cycle: selectedCycle.id,
      ...formData,
    };

    // Connect to the enrolment API later.
    console.log(enrollmentData);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#e3e1d4] bg-white px-4 py-3 text-sm text-dashboard-forest outline-none transition focus:border-dashboard-forest focus:ring-2 focus:ring-dashboard-forest/10";

  const cardClass =
    "rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-6 sm:p-8";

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
      value: selectedCycle.duration_in_months,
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
      value:
        formData.collection_method === "pickup"
          ? "Self pickup"
          : "Home delivery",
    },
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

      <DashboardPageHeading
        title="Complete your enrolment"
        description="You're one step closer to securing your next food basket."
      />

      {/* Enrolment steps */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-4 sm:p-6">
        {["Select package", "Enrolment", "Confirmation"].map((step, index) => (
          <div key={step} className="flex flex-1 items-center gap-2">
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
              className={`text-xs sm:text-sm ${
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

      <form
        onSubmit={handleSubmit}
        className="grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr]"
      >
        {/* Left column */}
        <div className="space-y-6">
          {/* Contact information */}
          <section className={cardClass}>
            <h2 className="font-display text-xl font-semibold text-dashboard-forest">
              Contact information
            </h2>

            <p className="mt-2 text-sm text-dashboard-copy">
              Provide a reachable phone number for updates concerning your
              contribution and basket collection.
            </p>

            <div className="mt-6">
              <label
                htmlFor="phone"
                className="text-sm font-medium text-dashboard-forest"
              >
                Phone number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="080 0000 0000"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
          </section>

          {/* Collection preference */}
          <section className={cardClass}>
            <h2 className="font-display text-xl font-semibold text-dashboard-forest">
              Basket collection
            </h2>

            <p className="mt-2 text-sm text-dashboard-copy">
              Choose how you would prefer to receive your food basket at the end
              of your contribution cycle.
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  value: "pickup",
                  title: "Self pickup",
                  description:
                    "Collect your basket from a designated AjoBasket pickup location.",
                },
                {
                  value: "delivery",
                  title: "Home delivery",
                  description:
                    "Have your basket delivered to your preferred address.",
                },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition ${
                    formData.collection_method === option.value
                      ? "border-dashboard-forest bg-dashboard-forest/5"
                      : "border-[#e3e1d4] hover:border-dashboard-forest/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="collection_method"
                    value={option.value}
                    checked={formData.collection_method === option.value}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 accent-dashboard-forest"
                  />

                  <div>
                    <p className="font-semibold text-dashboard-forest">
                      {option.title}
                    </p>

                    <p className="mt-1 text-sm leading-relaxed text-dashboard-copy">
                      {option.description}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            {formData.collection_method === "delivery" && (
              <div className="mt-6">
                <label
                  htmlFor="delivery_address"
                  className="text-sm font-medium text-dashboard-forest"
                >
                  Delivery address
                </label>

                <textarea
                  id="delivery_address"
                  name="delivery_address"
                  rows={4}
                  placeholder="Enter your complete delivery address"
                  value={formData.delivery_address}
                  onChange={handleChange}
                  className={`${inputClass} resize-y`}
                  required
                />
              </div>
            )}
          </section>

          {/* Contribution terms */}
          <section className={cardClass}>
            <h2 className="font-display text-xl font-semibold text-dashboard-forest">
              Your contribution commitment
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-dashboard-copy">
              Please review your contribution plan before confirming your
              enrolment.
            </p>

            <div className="mt-5 space-y-4 rounded-xl bg-[#f4f3ec] p-4">
              {[
                `Your monthly contribution is ${naira.format(
                  selectedCycle.monthly_contribution,
                )}.`,
                `Your contribution cycle runs for ${selectedCycle.duration_in_months} month(s).`,
                `Your cycle ends on ${formatDate(selectedCycle.end_date)}.`,
              ].map((term) => (
                <div key={term} className="flex items-start gap-3">
                  <span className="font-semibold text-dashboard-forest">✓</span>

                  <p className="text-sm leading-relaxed text-dashboard-copy">
                    {term}
                  </p>
                </div>
              ))}
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="accepted_terms"
                checked={formData.accepted_terms}
                onChange={handleChange}
                className="mt-1 h-4 w-4 shrink-0 accent-dashboard-forest"
                required
              />

              <span className="text-sm leading-relaxed text-dashboard-copy">
                I have reviewed my contribution plan and agree to AjoBasket's
                enrolment terms and conditions.
              </span>
            </label>
          </section>
        </div>

        {/* Right column */}
        <aside className="h-fit overflow-hidden rounded-2xl bg-dashboard-forest text-dashboard-cream lg:sticky lg:top-6">
          <div className="p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-white/60">
              Enrolment summary
            </p>

            {packageItem.package_image && (
              <img
                src={packageItem.package_image}
                alt={packageItem.name}
                className="mt-5 h-44 w-full rounded-xl bg-white/5 object-cover"
              />
            )}

            <h2 className="font-display mt-5 text-2xl font-semibold">
              {packageItem.name}
            </h2>

            <p className="mt-1 text-sm text-white/65">{selectedCycle.name}</p>

            <div className="mt-6 border-t border-white/15 pt-6">
              <p className="text-sm text-white/65">Monthly contribution</p>

              <p className="font-display mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                {naira.format(selectedCycle.monthly_contribution)}
              </p>

              <p className="mt-2 text-sm text-white/65">
                Every month for {selectedCycle.duration_in_months} month(s)
              </p>
            </div>

            {/* Payment indicators */}
            <div aria-hidden="true" className="mt-6 flex gap-1.5">
              {Array.from({
                length: Math.min(selectedCycle.duration_in_months, 12),
              }).map((_, index) => (
                <span
                  key={index}
                  className="h-8 flex-1 rounded-md border border-dashed border-white/25 bg-white/5"
                />
              ))}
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

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-medium text-white/80">
                Enrolment deadline
              </p>

              <p className="mt-1 text-sm font-semibold">
                {formatDate(selectedCycle.enrollment_closes_at)}
              </p>
            </div>

            <div className="mt-4 rounded-xl bg-white/5 p-4">
              <p className="text-xs leading-relaxed text-white/65">
                No payment is required on this page. Your contribution schedule
                will be available after completing your enrolment.
              </p>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="mt-6 w-full rounded-full bg-dashboard-harvest px-5 py-4 text-sm font-semibold text-dashboard-forest transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm enrolment
            </button>

            <p className="mt-3 text-center text-xs leading-relaxed text-white/50">
              Please ensure all your information is correct before proceeding.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default EnrollmentContent;
