import { Link } from "react-router-dom";
import { Icon } from "../components/Icon.jsx";

const container =
  "mx-auto w-[calc(100%_-_36px)] max-w-[1280px] md:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]";
const heading = "font-serif font-normal leading-[1.04] tracking-[-0.055em]";
const button =
  "inline-flex min-h-14 items-center justify-center gap-5 rounded-lg bg-[#28563d] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#19382a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1752e]";

function ProcessIcon({ name, className = "h-6 w-6" }) {
  const paths = {
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    basket: (
      <>
        <path d="m3 10 2 10h14l2-10H3Zm4 0 5-7 5 7M9 14v3m6-3v3" />
        <path d="M2 10h20" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="3" />
        <path d="M3 10h18m-5 5h2M7 15h4" />
      </>
    ),
    box: (
      <>
        <path d="m3 8 9-5 9 5v9l-9 5-9-5V8Zm0 0 9 5 9-5M12 13v9M7.5 5.5l9 5" />
      </>
    ),
    truck: (
      <>
        <path d="M1 5h13v13H1zM14 10h4l4 4v4h-8" />
        <circle cx="5.5" cy="18" r="2.5" fill="currentColor" stroke="none" />
        <circle cx="18" cy="18" r="2.5" fill="currentColor" stroke="none" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 7.5h.01" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4m10-4v4M3 10h18m-14 5h2m3 0h2m3 0h1" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const stages = [
  {
    number: "01",
    label: "CHOOSE",
    icon: "basket",
    title: "Find the right basket.",
    description:
      "Explore predefined food packages for your household or a special occasion. Choose the one you want to work towards.",
    note: "Package contents and prices are being confirmed.",
  },
  {
    number: "02",
    label: "CONTRIBUTE",
    icon: "wallet",
    title: "A little at a time.",
    description:
      "Make instalment contributions towards your chosen basket, spreading the cost of your food provisions over time.",
    note: "Contribution amounts and schedules will be published once confirmed.",
  },
  {
    number: "03",
    label: "RECEIVE",
    icon: "box",
    title: "Bring the food home.",
    description:
      "Receive your planned provisions through the delivery or collection option confirmed for your package.",
    note: "Service areas and fulfilment arrangements are being confirmed.",
  },
];

function JourneyPreview() {
  return (
    <div className="relative isolate overflow-hidden rounded-2xl bg-[#193e2d] p-6 text-[#faf8f1] sm:p-9 lg:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 -z-10 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_35px_#ffffff08,0_0_0_70px_#ffffff05]"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] font-bold tracking-[0.16em] text-[#d3e2ad]">
          YOUR FOOD JOURNEY
        </p>
        <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-medium text-[#dce6db]">
          Plan concept
        </span>
      </div>
      <p className={`${heading} mt-6 max-w-92.5 text-[clamp(32px,5vw,48px)]`}>
        Good things grow
        <br />
        with a plan.
      </p>
      <ol className="relative mt-8 grid list-none gap-3 p-0">
        {stages.map((stage, index) => (
          <li
            key={stage.number}
            className="relative flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.07] p-4 sm:p-5"
          >
            <span
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${index === 2 ? "bg-[#e8bd70] text-[#19382a]" : "bg-[#dce8bc] text-[#28563d]"}`}
            >
              <ProcessIcon name={stage.icon} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold tracking-widest text-[#c1d4b5]">
                STEP {stage.number}
              </p>
              <p className="mt-0.5 text-base font-semibold sm:text-lg">
                {
                  [
                    "Choose a food package",
                    "Contribute over time",
                    "Receive your provisions",
                  ][index]
                }
              </p>
            </div>
            <span
              aria-hidden="true"
              className="text-xs font-semibold text-[#c1d4b5]"
            >
              {stage.number}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[#dce6db]">
        <ProcessIcon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
        Illustrative process. Specific plan details are not yet published.
      </p>
    </div>
  );
}

function StageCard({ stage }) {
  return (
    <li className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9dfd0] bg-[#fffdf8] transition-colors hover:border-[#8ca184]">
      <div className="relative flex min-h-35.5 items-center justify-between overflow-hidden bg-[#e8eddf] p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -right-12 h-52 w-52 rounded-full border border-[#b8c5af] shadow-[0_0_0_22px_#ffffff44]"
        />
        <div className="relative">
          <span className="text-[10px] font-bold tracking-[0.16em] text-[#476247]">
            STAGE {stage.number}
          </span>
          <p className="mt-1 text-sm font-bold tracking-wider">{stage.label}</p>
        </div>
        <span className="relative grid h-20 w-20 shrink-0 place-items-center rounded-full border border-[#b8c5af] bg-[#f8f8ef] text-[#315c40] transition-transform group-hover:scale-105 motion-reduce:transform-none">
          <ProcessIcon name={stage.icon} className="h-10 w-10" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-2xl font-semibold leading-tight tracking-tight">
          {stage.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#5b655b] sm:text-base">
          {stage.description}
        </p>
        <p className="mt-auto pt-6 text-xs leading-relaxed text-[#586753]">
          <span className="flex items-start gap-2 border-t border-[#e0e4d9] pt-4">
            <ProcessIcon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
            {stage.note}
          </span>
        </p>
      </div>
    </li>
  );
}

export function HowItWorksPage() {
  return (
    <main
      className="overflow-hidden bg-[#faf8f1] font-sans text-base leading-relaxed text-[#19382a]"
      aria-label="How AjoBasket works"
    >
      {/* Hero */}
      <section
        className={`${container} grid items-center gap-8 py-10 md:grid-cols-[1fr_1fr] md:gap-10 md:py-16 xl:gap-20 xl:py-20`}
        aria-labelledby="process-title"
      >
        <div>
          <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em]">
            <span className="h-2 w-2 rounded-full bg-[#a7bc78]" /> HOW AJOBASKET
            WORKS
          </p>
          <h1
            id="process-title"
            className={`${heading} mt-5 text-[clamp(44px,10vw,74px)] md:text-[clamp(48px,6vw,86px)]`}
          >
            One food goal.
            <br />
            <em className="font-normal text-[#5c8052]">Three simple steps.</em>
          </h1>
          <p className="mt-6 max-w-122.5 text-[clamp(16px,1.5vw,20px)] leading-relaxed text-[#5b655b]">
            Choose a food basket, contribute towards it over time, and receive
            your provisions. A simpler way to prepare for the food your home
            needs.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link to="/packages" className={button}>
              Explore food plans <ProcessIcon name="arrow" />
            </Link>
            <a
              href="#process-stages"
              className="inline-flex items-center gap-2 text-sm font-bold hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1752e]"
            >
              See the steps <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <JourneyPreview />
      </section>

      {/* Three stages */}
      <section
        id="process-stages"
        className="scroll-mt-24 border-y border-[#dce1d4] bg-[#eff1e6]"
        aria-labelledby="stages-title"
      >
        <div className={`${container} py-12 md:py-20`}>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-12">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em]">
                FROM PLAN TO PROVISIONS
              </p>
              <h2
                id="stages-title"
                className={`${heading} mt-3 text-[clamp(38px,8vw,62px)]`}
              >
                Let’s break it down.
              </h2>
            </div>
            <p className="max-w-91.25 text-[#5b655b]">
              Every food plan follows the same three stages, so you know what
              you’re working towards.
            </p>
          </div>
          <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">
            {stages.map((stage) => (
              <StageCard key={stage.number} stage={stage} />
            ))}
          </ol>
        </div>
      </section>

      {/* Receiving your basket */}
      <section
        className={`${container} grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-20 xl:gap-20`}
        aria-labelledby="handoff-title"
      >
        <figure className="m-0 overflow-hidden rounded-2xl border border-[#dedfd5] bg-[#e7d6ae]">
          <img
            src="/images/produce-market.webp"
            alt="Fresh vegetables arranged at a produce market"
            width="1400"
            height="1050"
            loading="lazy"
            decoding="async"
            className="aspect-4/3 w-full object-cover"
          />
          <figcaption className="flex flex-wrap justify-between gap-2 px-4 py-3 text-[10px] font-medium text-[#514e3d] sm:px-5">
            <span>Illustrative market photography</span>
            <a
              className="underline decoration-[#8d805d] underline-offset-2"
              href="https://unsplash.com/photos/D6Tu_L3chLE"
              target="_blank"
              rel="noreferrer"
            >
              Photo by nrd / Unsplash
            </a>
          </figcaption>
        </figure>
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em]">
            THE FINAL STEP
          </p>
          <h2
            id="handoff-title"
            className={`${heading} mt-3 text-[clamp(38px,8vw,62px)]`}
          >
            From our basket
            <br />
            to your home.
          </h2>
          <p className="mt-5 max-w-122.5 text-[#5b655b]">
            Delivery or collection will be arranged according to the confirmed
            details of your food package.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              {
                icon: "truck",
                title: "Delivery",
                text: "Service areas and delivery details to be confirmed.",
              },
              {
                icon: "pin",
                title: "Collection",
                text: "Collection locations and arrangements to be confirmed.",
              },
            ].map((option) => (
              <article
                key={option.title}
                className="rounded-xl border border-[#d9dfd0] bg-[#fffdf8] p-4"
              >
                <ProcessIcon
                  name={option.icon}
                  className="h-7 w-7 text-[#5c8052]"
                />
                <h3 className="mt-3 font-semibold">{option.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5b655b]">
                  {option.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plan information */}
      <section
        className={`${container} pb-12 md:pb-20`}
        aria-labelledby="details-title"
      >
        <div className="grid gap-7 rounded-2xl border border-[#d7ddce] bg-[#eeefe6] p-6 sm:p-9 md:grid-cols-[0.85fr_1.15fr] md:gap-12 lg:p-12">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em]">
              KNOW BEFORE YOU JOIN
            </p>
            <h2
              id="details-title"
              className={`${heading} mt-3 text-[clamp(34px,6vw,52px)]`}
            >
              Clarity comes first.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5b655b]">
              The following information will be shared once each plan is
              confirmed.
            </p>
          </div>
          <ul className="m-0 grid list-none gap-4 p-0">
            {[
              {
                icon: "basket",
                title: "What’s in your basket",
                text: "The predefined food items and package price.",
              },
              {
                icon: "calendar",
                title: "Your contribution schedule",
                text: "The instalment amounts and payment timing.",
              },
              {
                icon: "pin",
                title: "How you’ll receive it",
                text: "The fulfilment date and delivery or collection arrangements.",
              },
            ].map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-4 border-b border-[#d2dac9] pb-4 last:border-0 last:pb-0"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#dce6cf] text-[#315c40]">
                  <ProcessIcon name={item.icon} />
                </span>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#5b655b]">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section
        className={`${container} grid gap-7 border-t border-[#d9dfd0] py-12 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-16`}
        aria-labelledby="questions-title"
      >
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em]">
            GOOD TO KNOW
          </p>
          <h2
            id="questions-title"
            className={`${heading} mt-3 text-[clamp(38px,8vw,56px)]`}
          >
            A few questions
            <br />
            you might have.
          </h2>
        </div>
        <div className="grid gap-3">
          {[
            {
              q: "What can I plan for?",
              a: "AjoBasket is being designed around predefined food packages. Explore the package catalogue for current concepts and future confirmed details.",
            },
            {
              q: "How much will I contribute?",
              a: "Amounts depend on the package and its contribution schedule. Exact prices and instalment amounts have not yet been published.",
            },
            {
              q: "How will I receive my basket?",
              a: "Delivery or collection will form part of the confirmed package arrangements. Service areas and fulfilment dates will be shared once confirmed.",
            },
          ].map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl border border-[#d9dfd0] bg-[#fffdf8] px-5 py-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#b1752e] [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e8eddf] text-xl font-normal leading-none group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-6 text-sm leading-relaxed text-[#5b655b]">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section
        className={`${container} pb-12 md:pb-20`}
        aria-labelledby="process-cta-title"
      >
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#19382a] p-7 text-[#faf8f1] sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:p-14">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_30px_#ffffff08,0_0_0_60px_#ffffff05]"
          />
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#d6e3ab]">
              GOOD THINGS GROW WITH A PLAN
            </p>
            <h2
              id="process-cta-title"
              className={`${heading} mt-3 text-[clamp(38px,8vw,62px)]`}
            >
              Your next step
              <br className="sm:hidden" /> starts here.
            </h2>
            <p className="mt-4 max-w-xl text-[#dce6db]">
              Discover the food package concepts AjoBasket is preparing for
              households.
            </p>
          </div>
          <Link
            to="/packages"
            className="mt-7 inline-flex min-h-14 shrink-0 items-center justify-center gap-5 rounded-lg bg-[#e8bd70] px-6 py-4 text-sm font-bold text-[#19382a] transition hover:bg-[#f2d39a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:mt-0"
          >
            Explore food packages <ProcessIcon name="arrow" />
          </Link>
        </div>
      </section>
    </main>
  );
}

