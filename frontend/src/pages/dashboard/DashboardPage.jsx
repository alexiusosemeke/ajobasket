import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link, useOutletContext } from "react-router-dom";
import { Icon } from "../../components/Icon.jsx";
import { displayName } from "../../utils/functions.js";

const EASE_OUT = [0.23, 1, 0.32, 1];
const TALLY_SLOTS = 12;

const START_STEPS = [
  {
    title: "Choose a package",
    body: "Review confirmed food packages and quantities when the catalogue opens.",
    to: "/account/packages",
    cta: "Browse packages",
  },
  {
    title: "Confirm a cycle",
    body: "Your contribution cadence and due dates are locked in when you join.",
  },
  {
    title: "Contribute at your pace",
    body: "Make payments over time and track each slot as your basket fills.",
  },
];

const PLAN_METRICS = [
  {
    label: "Selected package",
    value: "None yet",
    hint: "Choose a confirmed package to begin",
    to: "/account/packages",
    linkLabel: "Browse packages",
  },
  {
    label: "Cycle progress",
    value: "0%",
    hint: "Starts when you join a cycle",
  },
  {
    label: "Contributions made",
    value: "0",
    hint: "₦0 total contributed so far",
    to: "/account/contributions",
    linkLabel: "View history",
  },
  {
    label: "Fulfilment status",
    value: "Not scheduled",
    hint: "Delivery or collection updates appear here",
    to: "/account/fulfilment",
    linkLabel: "View fulfilment",
  },
];

const CYCLE_MODES = [
  {
    id: "weekly",
    label: "Weekly",
    slotsLabel: "12 smaller weekly slots",
    summary: "Best for households aligning contributions with weekly cashflow.",
    checkpoints: [
      { stage: "Start", detail: "Pick a confirmed package and lock in your cycle." },
      { stage: "Mid-cycle", detail: "Track each weekly payment directly in your basket." },
      { stage: "Completion", detail: "Fulfilment opens once all cycle slots are filled." },
    ],
  },
  {
    id: "biweekly",
    label: "Bi-weekly",
    slotsLabel: "6 bi-weekly slots",
    summary: "Balances fewer payment reminders with steady progress toward provisions.",
    checkpoints: [
      { stage: "Start", detail: "Confirm your package contents and schedule terms." },
      { stage: "Mid-cycle", detail: "Contribute every two weeks without losing track." },
      { stage: "Completion", detail: "Receive confirmed delivery or collection details." },
    ],
  },
  {
    id: "monthly",
    label: "Monthly",
    slotsLabel: "3 monthly slots",
    summary: "Suited to households and organisations budgeting by monthly salary cycles.",
    checkpoints: [
      { stage: "Start", detail: "Select a package sized for your household or team." },
      { stage: "Mid-cycle", detail: "Clear each monthly instalment on your cycle dates." },
      { stage: "Completion", detail: "Coordinate scheduled pickup or delivery on completion." },
    ],
  },
];

const CATALOGUE_EXPECTATIONS = [
  {
    title: "Confirmed staple bundles",
    body: "Every package lists exact items and quantities before you commit.",
  },
  {
    title: "Transparent total price",
    body: "You see the confirmed total and contribution terms upfront.",
  },
  {
    title: "Delivery or collection",
    body: "Fulfilment options are confirmed alongside available service areas.",
  },
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function slotCaption(slotIndex) {
  if (slotIndex === 0) {
    return "Slot 1 · First contribution slot, ready when you join a cycle.";
  }
  if (slotIndex === TALLY_SLOTS - 1) {
    return `Slot ${TALLY_SLOTS} · Final contribution completes the basket for fulfilment.`;
  }
  return `Slot ${slotIndex + 1} · Scheduled instalment toward your package total.`;
}

function BasketLedgerStrip({ filled = 0 }) {
  const [inspectedSlot, setInspectedSlot] = useState(0);

  return (
    <div>
      <div
        aria-label={`${filled} of ${TALLY_SLOTS} contribution slots filled`}
        className="flex items-end gap-1.5 sm:gap-2"
        role="group"
      >
        {Array.from({ length: TALLY_SLOTS }).map((_, i) => {
          const isFilled = i < filled;
          const isNext = i === filled;
          const isSelected = inspectedSlot === i;

          return (
            <button
              aria-label={`Contribution slot ${i + 1} of ${TALLY_SLOTS}`}
              aria-pressed={isSelected}
              className={[
                "h-12 flex-1 rounded-t-sm rounded-b-lg border transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 sm:h-16",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest",
                "[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1",
                isFilled
                  ? "border-dashboard-harvest bg-dashboard-harvest"
                  : isSelected
                    ? "border-dashboard-harvest bg-dashboard-harvest/20"
                    : isNext
                      ? "border-dashboard-harvest/70 border-dashed bg-dashboard-harvest/10"
                      : "border-dashed border-white/25 bg-white/[0.03] hover:border-white/50 hover:bg-white/[0.08]",
              ].join(" ")}
              key={i}
              onClick={() => setInspectedSlot(i)}
              onMouseEnter={() => setInspectedSlot(i)}
              type="button"
            />
          );
        })}
      </div>

      <p className="mt-4 text-sm leading-6 text-white/75">
        {slotCaption(inspectedSlot)}
      </p>
    </div>
  );
}

export function DashboardPage() {
  const { user } = useOutletContext();
  const [cadenceId, setCadenceId] = useState("weekly");
  const reduceMotion = useReducedMotion();
  const firstName = displayName(user).split(" ")[0];
  const activeCadence =
    CYCLE_MODES.find((mode) => mode.id === cadenceId) ?? CYCLE_MODES[0];

  return (
    <div className="space-y-8">
      {/* GREETING & ACTIONS */}
      <header className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-dashboard-forest sm:text-4xl">
            {greeting()}, {firstName}.
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-6 text-dashboard-copy">
            Plan ahead for your household provisions, contribute over time, and
            track delivery or collection in one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#cbd2c6] bg-dashboard-surface px-4 py-2.5 text-sm font-semibold text-dashboard-forest transition-[transform,background-color,border-color] duration-150 hover:border-dashboard-sage hover:bg-dashboard-positive-soft active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
            to="/account/plans"
          >
            My food plans
          </Link>
          <Link
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-dashboard-forest px-5 py-2.5 text-sm font-semibold text-[#fffefa] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-dashboard-green active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
            to="/account/packages"
          >
            Explore packages
            <Icon
              className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
              name="arrow"
              size={16}
            />
          </Link>
        </div>
      </header>

      {/* SECTION 1: FOCAL BASKET + ONBOARDING */}
      <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col justify-between gap-8 rounded-2xl bg-dashboard-forest p-6 text-dashboard-cream sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-sm text-white/75">Total contributed</p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-dashboard-harvest">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-dashboard-harvest" />
                  Cycle not started
                </span>
              </div>
              <p className="mt-3 text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl">
                ₦0
              </p>
            </div>
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-dashboard-harvest"
            >
              <Icon name="receipt" size={20} />
            </span>
          </div>

          <BasketLedgerStrip filled={0} />

          <Link
            className="group flex min-h-11 items-center justify-between border-t border-white/15 pt-4 text-sm font-medium text-white/85 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dashboard-harvest"
            to="/account/contributions"
          >
            <span>View contribution history</span>
            <Icon
              className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
              name="arrow"
              size={16}
            />
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-dashboard-forest">
                Get started in three steps
              </h2>
              <Icon className="text-dashboard-sage" name="calendar" size={19} />
            </div>
            <p className="mt-1 text-sm text-dashboard-copy">
              No active cycle yet. Here is how your household plan begins.
            </p>

            <ol className="mt-6">
              {START_STEPS.map((step, i) => {
                const isCurrent = i === 0;
                const isLast = i === START_STEPS.length - 1;
                return (
                  <li
                    className="relative flex gap-4 pb-6 last:pb-0"
                    key={step.title}
                  >
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-[#e3e1d4]"
                      />
                    )}
                    <span
                      className={[
                        "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                        isCurrent
                          ? "bg-dashboard-harvest text-dashboard-forest"
                          : "border border-[#d9d7c8] bg-dashboard-surface text-[#7d867b]",
                      ].join(" ")}
                    >
                      {i + 1}
                    </span>
                    <div className="pt-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p
                          className={[
                            "text-sm font-semibold",
                            isCurrent
                              ? "text-dashboard-forest"
                              : "text-dashboard-copy",
                          ].join(" ")}
                        >
                          {step.title}
                        </p>
                        {isCurrent && (
                          <span className="rounded-full bg-dashboard-pending-soft px-2 py-0.5 text-[11px] font-semibold text-dashboard-pending">
                            Next step
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-5 text-dashboard-copy">
                        {step.body}
                      </p>
                      {step.to && (
                        <Link
                          className="group mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-dashboard-green underline-offset-4 hover:text-dashboard-forest hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
                          to={step.to}
                        >
                          <span>{step.cta}</span>
                          <Icon
                            className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                            name="arrow"
                            size={14}
                          />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4-COLUMN HOUSEHOLD METRIC STRIP */}
      <section aria-labelledby="plan-overview">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h2
            className="text-lg font-semibold text-dashboard-forest"
            id="plan-overview"
          >
            Your plan at a glance
          </h2>
          <Link
            className="group inline-flex items-center gap-1 text-sm font-semibold text-dashboard-green underline-offset-4 hover:text-dashboard-forest hover:underline"
            to="/account/plans"
          >
            <span>View all plans</span>
            <Icon
              className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
              name="arrow"
              size={14}
            />
          </Link>
        </div>

        <dl className="grid divide-y divide-[#e3e1d4] rounded-2xl border border-[#e3e1d4] bg-dashboard-surface sm:grid-cols-2 sm:divide-x sm:divide-y xl:grid-cols-4 xl:divide-y-0">
          {PLAN_METRICS.map((metric) => (
            <div className="flex flex-col justify-between p-5 sm:p-6" key={metric.label}>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-dashboard-copy uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-2 text-2xl font-semibold text-dashboard-forest tabular-nums">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs text-dashboard-copy">{metric.hint}</p>
              </div>
              {metric.to && (
                <Link
                  className="group mt-4 inline-flex w-fit items-center gap-1 text-xs font-semibold text-dashboard-green hover:text-dashboard-forest hover:underline hover:underline-offset-4"
                  to={metric.to}
                >
                  <span>{metric.linkLabel}</span>
                  <Icon
                    className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                    name="arrow"
                    size={13}
                  />
                </Link>
              )}
            </div>
          ))}
        </dl>
      </section>

      {/* SECTION 3: INTERACTIVE CYCLE RHYTHM GUIDE */}
      <section
        aria-labelledby="cycle-rhythm-heading"
        className="rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-6 sm:p-8"
      >
        <div className="flex flex-col items-start justify-between gap-4 border-b border-dashboard-line pb-5 lg:flex-row lg:items-center">
          <div>
            <p className="text-[11px] font-bold tracking-[0.09em] text-dashboard-sage uppercase">
              CYCLE RHYTHM GUIDE
            </p>
            <h2
              className="mt-1 text-lg font-semibold text-dashboard-forest"
              id="cycle-rhythm-heading"
            >
              See how a contribution cycle fits your routine
            </h2>
          </div>

          <div
            aria-label="Preview contribution cadence"
            className="inline-flex rounded-xl border border-dashboard-line bg-dashboard-cream p-1"
            role="tablist"
          >
            {CYCLE_MODES.map((mode) => {
              const selected = cadenceId === mode.id;
              return (
                <button
                  aria-selected={selected}
                  className={[
                    "relative min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest",
                    selected
                      ? "text-dashboard-forest"
                      : "text-dashboard-copy hover:text-dashboard-forest",
                  ].join(" ")}
                  key={mode.id}
                  onClick={() => setCadenceId(mode.id)}
                  role="tab"
                  type="button"
                >
                  {selected && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg border border-dashboard-line bg-dashboard-surface shadow-xs"
                      layoutId="cycle-cadence-pill"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 460, damping: 36 }
                      }
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mt-5"
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            key={activeCadence.id}
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <p className="text-sm font-semibold text-dashboard-forest">
                {activeCadence.slotsLabel}
              </p>
              <p className="text-xs text-dashboard-copy">
                Illustrative guide · Confirmed schedules appear when packages open
              </p>
            </div>
            <p className="mt-1 text-sm text-dashboard-copy">
              {activeCadence.summary}
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {activeCadence.checkpoints.map((point, index) => (
                <div
                  className="rounded-xl border border-dashboard-line bg-dashboard-cream/70 p-4"
                  key={point.stage}
                >
                  <span className="text-[11px] font-bold tracking-wider text-dashboard-sage uppercase">
                    0{index + 1} · {point.stage}
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-dashboard-forest">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* SECTION 4: PACKAGE COLLECTION PREVIEW */}
      <section
        aria-labelledby="dashboard-collection-preview"
        className="group grid overflow-hidden rounded-2xl border border-[#e3e1d4] bg-dashboard-surface xl:grid-cols-[0.95fr_1.05fr]"
      >
        <figure className="relative m-0 min-h-60 overflow-hidden bg-dashboard-surface-muted">
          <img
            alt="Fresh market provisions arranged in bowls, shown as illustrative food photography"
            className="block h-full max-h-80 w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02] motion-reduce:transition-none xl:max-h-none"
            height="800"
            src="/images/produce-market.webp"
            width="1200"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#14261b]/80 to-transparent px-5 py-3.5 text-xs text-[#fffefa]">
            Illustrative food photography · Package contents confirmed at launch
          </figcaption>
        </figure>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold tracking-[0.09em] text-dashboard-sage uppercase">
                FOOD PACKAGE CATALOGUE
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-dashboard-pending-soft px-2.5 py-1 text-xs font-semibold text-dashboard-pending">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                Catalogue in preparation
              </span>
            </div>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight text-dashboard-forest"
              id="dashboard-collection-preview"
            >
              What to expect when packages open
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-dashboard-copy">
              AjoBasket only publishes packages once staple quantities, prices,
              and fulfilment routes are confirmed.
            </p>

            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {CATALOGUE_EXPECTATIONS.map((item) => (
                <li
                  className="rounded-xl border border-dashboard-line bg-dashboard-cream/60 p-3.5"
                  key={item.title}
                >
                  <p className="text-xs font-semibold text-dashboard-forest">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-dashboard-copy">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-dashboard-line pt-4">
            <Link
              className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-dashboard-green hover:text-dashboard-forest hover:underline hover:underline-offset-4"
              to="/account/packages"
            >
              <span>Open Explore Packages</span>
              <Icon
                className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/link:translate-x-0.5"
                name="arrow"
                size={15}
              />
            </Link>
            <Link
              className="text-sm font-medium text-dashboard-copy hover:text-dashboard-forest hover:underline hover:underline-offset-4"
              to="/how-it-works"
            >
              Read how AjoBasket works
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: ACTIVITY, COMING UP & ACCOUNT CHECKLIST */}
      <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <div className="flex flex-col justify-between rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-6">
          <div>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-semibold text-dashboard-forest">
                Recent contributions
              </h2>
              <Link
                className="text-xs font-semibold text-dashboard-green underline-offset-4 hover:text-dashboard-forest hover:underline"
                to="/account/contributions"
              >
                See all
              </Link>
            </div>

            <div className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#d8dfd1] bg-dashboard-positive-soft text-dashboard-sage"
              >
                <Icon name="receipt" size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-dashboard-forest">
                  No contributions recorded yet
                </p>
                <p className="mt-1 text-sm leading-relaxed text-dashboard-copy">
                  Once you join a cycle, every payment date, amount, and receipt
                  reference will appear here.
                </p>
              </div>
            </div>
          </div>

          <Link
            className="group mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-dashboard-green underline-offset-4 hover:text-dashboard-forest hover:underline"
            to="/account/packages"
          >
            <span>Choose a package to start</span>
            <Icon
              className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
              name="arrow"
              size={14}
            />
          </Link>
        </div>

        <aside className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e3e1d4] bg-dashboard-surface">
          <div className="border-b border-[#eeede5] border-l-[3px] border-l-dashboard-harvest p-6">
            <h2 className="text-lg font-semibold text-dashboard-forest">
              Coming up
            </h2>
            <p className="mt-2 text-sm font-semibold text-dashboard-forest">
              Next contribution
            </p>
            <p className="mt-1 text-sm leading-relaxed text-dashboard-copy">
              No payment due. Your amount and due date appear once you join a
              cycle.
            </p>
          </div>

          <div className="p-6">
            <p className="text-sm font-semibold text-dashboard-forest">
              Delivery and collection
            </p>
            <p className="mt-1 text-sm leading-relaxed text-dashboard-copy">
              No scheduled updates yet. Confirmed pickup or delivery details
              will show here.
            </p>
            <Link
              className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-dashboard-green underline-offset-4 hover:text-dashboard-forest hover:underline"
              to="/account/fulfilment"
            >
              <span>View fulfilment details</span>
              <Icon
                className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
                name="arrow"
                size={14}
              />
            </Link>
          </div>
        </aside>

        <div className="flex flex-col justify-between rounded-2xl border border-[#e3e1d4] bg-dashboard-surface p-6 lg:col-span-2 xl:col-span-1">
          <div>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-semibold text-dashboard-forest">
                Account &amp; support
              </h2>
              <Link
                className="text-xs font-semibold text-dashboard-green underline-offset-4 hover:text-dashboard-forest hover:underline"
                to="/account/profile"
              >
                Manage profile
              </Link>
            </div>

            <ul className="divide-y divide-dashboard-line text-sm">
              <li className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-dashboard-copy">Signed-in email</span>
                <span className="truncate font-semibold text-dashboard-forest">
                  {user.email}
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-dashboard-copy">Security</span>
                <Link
                  className="font-semibold text-dashboard-green hover:underline"
                  to="/account/profile"
                >
                  Update password
                </Link>
              </li>
              <li className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-dashboard-copy">Questions</span>
                <Link
                  className="font-semibold text-dashboard-green hover:underline"
                  to="/account/help"
                >
                  Help Centre
                </Link>
              </li>
            </ul>
          </div>

          <p className="mt-4 text-xs text-dashboard-copy">
            Keep your account details ready ahead of package selection.
          </p>
        </div>
      </section>
    </div>
  );
}
