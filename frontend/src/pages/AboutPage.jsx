import { Link } from "react-router-dom";

const container =
  "mx-auto w-[calc(100%_-_36px)] max-w-[1280px] md:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]";
const heading = "font-serif font-normal leading-[1.04] tracking-[-0.055em]";
const eyebrow = "text-[11px] font-bold uppercase tracking-[0.14em]";
const primaryButton =
  "inline-flex min-h-14 items-center justify-center gap-5 rounded-lg bg-[#28563d] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#19382a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1752e]";

function AboutIcon({ name, className = "h-6 w-6" }) {
  const paths = {
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    basket: (
      <>
        <path d="m3 10 2 10h14l2-10H3Zm4 0 5-7 5 7M9 14v3m6-3v3" />
        <path d="M2 10h20" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" />
      </>
    ),
    box: (
      <path d="m3 8 9-5 9 5v9l-9 5-9-5V8Zm0 0 9 5 9-5M12 13v9M7.5 5.5l9 5" />
    ),
    home: (
      <>
        <path d="m3 10 9-7 9 7v10H3V10Z" />
        <path d="M9 20v-7h6v7" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6m3 4a5 5 0 0 1 3 4v3" />
      </>
    ),
    sprout: (
      <>
        <path d="M12 22V11M12 14C5 14 2 10 2 4c6 0 10 4 10 10Zm0-3C12 5 16 2 22 2c0 6-4 9-10 9Z" />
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

const principles = [
  {
    number: "01",
    icon: "basket",
    title: "A clear goal.",
    text: "Know the food package you are working towards before you begin contributing.",
  },
  {
    number: "02",
    icon: "calendar",
    title: "A manageable pace.",
    text: "Spread contributions over time instead of preparing for everything at once.",
  },
  {
    number: "03",
    icon: "box",
    title: "A clear handoff.",
    text: "Understand how to receive your provisions through delivery or collection once arrangements are confirmed.",
  },
];

function MarketPhoto() {
  return (
    <figure className="relative m-0 overflow-hidden rounded-2xl bg-[#e7d6ae]">
      <div className="relative isolate overflow-hidden">
        <img
          src="/images/produce-market.webp"
          alt="Colourful fresh vegetables arranged at a produce market"
          width="1400"
          height="1050"
          fetchPriority="high"
          decoding="async"
          className="aspect-4/3 w-full object-cover md:aspect-5/5 xl:aspect-6/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#10291b]/80 via-transparent to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
          <div className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.15em]">
            <span className="h-2 w-2 rounded-full bg-[#e8bd70]" /> THE EVERYDAY
            ESSENTIALS
          </div>
          <p className={`${heading} max-w-95 text-[clamp(28px,4vw,48px)]`}>
            Good food.
            <br />
            More room to plan.
          </p>
        </div>
      </div>
      <figcaption className="flex flex-wrap justify-between gap-2 px-4 py-3 text-[10px] font-medium text-[#514e3d] sm:px-5">
        <span>Illustrative market photography</span>
        <a
          href="https://unsplash.com/photos/D6Tu_L3chLE"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-[#8d805d] underline-offset-2"
        >
          Photo by nrd / Unsplash
        </a>
      </figcaption>
    </figure>
  );
}

export function AboutPage() {
  return (
    <main
      className="overflow-hidden bg-[#faf8f1] font-sans text-base leading-relaxed text-[#19382a]"
      aria-label="About AjoBasket"
    >
      {/* Brand introduction */}
      <section
        className={`${container} grid items-center gap-9 py-10 md:grid-cols-[1fr_1fr] md:gap-10 md:py-16 xl:gap-20 xl:py-20`}
        aria-labelledby="about-title"
      >
        <div>
          <p className={`${eyebrow} flex items-center gap-2`}>
            <span className="h-2 w-2 rounded-full bg-[#a7bc78]" /> ABOUT
            AJOBASKET
          </p>
          <h1
            id="about-title"
            className={`${heading} mt-5 text-[clamp(44px,10vw,74px)] md:text-[clamp(48px,6vw,86px)]`}
          >
            Good food.
            <br />
            Better planning.
            <br />
            <em className="font-normal text-[#5c8052]">Fuller tables.</em>
          </h1>
          <p className="mt-6 max-w-122.5 text-[clamp(16px,1.5vw,20px)] leading-relaxed text-[#5b655b]">
            We believe preparing for the food your home needs should start with
            a clear plan, not a last-minute rush.
          </p>
          <p className="mt-4 max-w-116.25 text-[#5b655b]">
            AjoBasket is a food provisioning platform built around predefined
            food packages and instalment contributions.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link to="/how-it-works" className={primaryButton}>
              Discover how it works <AboutIcon name="arrow" />
            </Link>
            <a
              href="#about-purpose"
              className="inline-flex items-center gap-2 text-sm font-bold hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1752e]"
            >
              Our purpose <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <MarketPhoto />
      </section>

      {/* Our purpose */}
      <section
        id="about-purpose"
        className="scroll-mt-24 bg-[#193e2d] text-[#faf8f1]"
        aria-labelledby="purpose-title"
      >
        <div
          className={`${container} grid gap-8 py-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-14 md:py-20 xl:gap-24`}
        >
          <div>
            <p className={`${eyebrow} flex items-center gap-2 text-[#d3e2ad]`}>
              <span className="h-2 w-2 rounded-full bg-[#a7bc78]" /> THE IDEA
              BEHIND AJOBASKET
            </p>
            <h2
              id="purpose-title"
              className={`${heading} mt-4 text-[clamp(38px,8vw,64px)]`}
            >
              A little preparation.
              <br />
              <em className="font-normal text-[#d6e3ab]">
                A meaningful difference.
              </em>
            </h2>
          </div>
          <div className="relative border-t border-white/20 pt-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <AboutIcon
              name="sprout"
              className="mb-5 h-10 w-10 text-[#e8bd70]"
            />
            <p className="text-lg leading-relaxed text-[#f2f4e9] sm:text-xl">
              Food is part of everyday life and the moments we celebrate
              together. We want to make planning for it more considered and
              manageable.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#dce6db] sm:text-base">
              By bringing a defined package and instalment contributions
              together, AjoBasket gives people a food goal to work towards over
              time.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section
        className={`${container} py-12 md:py-20`}
        aria-labelledby="principles-title"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-12">
          <div>
            <p className={eyebrow}>WHAT GUIDES US</p>
            <h2
              id="principles-title"
              className={`${heading} mt-3 text-[clamp(38px,8vw,62px)]`}
            >
              Built around real life.
            </h2>
          </div>
          <p className="max-w-90 text-[#5b655b]">
            Three simple principles shape the way we are building AjoBasket.
          </p>
        </div>
        <dl className="m-0 grid gap-4 md:grid-cols-3 md:gap-5">
          {principles.map((item) => (
            <div
              key={item.number}
              className="group flex flex-col rounded-2xl border border-[#d9dfd0] bg-[#fffdf8] p-6 transition-colors hover:border-[#8ca184] sm:p-8"
            >
              <div className="mb-7 flex items-start justify-between">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[#e8eddf] text-[#28563d] transition-transform group-hover:scale-105 motion-reduce:transform-none">
                  <AboutIcon name={item.icon} className="h-8 w-8" />
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs font-bold tracking-widest text-[#63735f]"
                >
                  {item.number}
                </span>
              </div>
              <dt className="text-2xl font-semibold leading-tight tracking-tight">
                {item.title}
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-[#5b655b] sm:text-base">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Who we are building for */}
      <section
        className="border-y border-[#dce1d4] bg-[#eff1e6]"
        aria-labelledby="audience-title"
      >
        <div
          className={`${container} grid gap-8 py-12 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:py-20 xl:gap-20`}
        >
          <div>
            <p className={eyebrow}>WHO WE ARE BUILDING FOR</p>
            <h2
              id="audience-title"
              className={`${heading} mt-3 text-[clamp(38px,8vw,62px)]`}
            >
              For your home.
              <br />
              <em className="font-normal text-[#5c8052]">And beyond.</em>
            </h2>
            <p className="mt-5 max-w-92.5 text-[#5b655b]">
              Different people have different food goals. We are building with
              those needs in mind.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <article className="flex flex-col rounded-2xl bg-[#dce5cf] p-6 sm:p-7">
              <AboutIcon
                name="home"
                className="mb-8 h-10 w-10 text-[#28563d]"
              />
              <h3 className="text-xl font-semibold tracking-tight">
                Individuals &amp; households
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#465b46]">
                Plan ahead for everyday essentials or the occasions that bring
                your loved ones together.
              </p>
              <span className="mt-auto pt-6 text-[10px] font-bold uppercase tracking-widest text-[#465b46]">
                At the heart of AjoBasket
              </span>
            </article>
            <article className="flex flex-col rounded-2xl border border-[#d9dfd0] bg-[#fffdf8] p-6 sm:p-7">
              <AboutIcon
                name="people"
                className="mb-8 h-10 w-10 text-[#5c8052]"
              />
              <h3 className="text-xl font-semibold tracking-tight">
                Organisations
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5b655b]">
                Food provisioning for groups and wider communities is also part
                of our intended scope.
              </p>
              <span className="mt-auto pt-6 text-[10px] font-bold uppercase tracking-widest text-[#63735f]">
                Specific options to be confirmed
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* Brand commitment */}
      <section
        className={`${container} py-12 md:py-20`}
        aria-labelledby="commitment-title"
      >
        <div className="grid items-center gap-8 rounded-2xl border border-[#ddd8c9] bg-[#f1e7d1] p-6 sm:p-10 md:grid-cols-[1fr_1fr] md:gap-12 xl:p-14">
          <div>
            <p className={eyebrow}>CLARITY BEFORE COMMITMENT</p>
            <h2
              id="commitment-title"
              className={`${heading} mt-3 text-[clamp(34px,6vw,52px)]`}
            >
              Know what you are planning for.
            </h2>
            <p className="mt-4 max-w-102.5 text-[#515a48]">
              Our goal is to make essential plan information clear before a
              package becomes available to join.
            </p>
          </div>
          <ul className="m-0 grid list-none gap-3 p-0">
            {[
              "Food package contents and prices",
              "Contribution amounts and schedules",
              "Delivery or collection arrangements",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-lg border border-[#ded7c3] bg-[#fffdf8]/70 px-4 py-4 text-sm font-semibold"
              >
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#dce5cf] text-[#28563d]"
                >
                  ✓
                </span>
                {item}
              </li>
            ))}
            <li className="px-1 text-xs leading-relaxed text-[#555e4c]">
              These details are still being confirmed and will be published when
              ready.
            </li>
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className={`${container} pb-10 md:pb-16`}
        aria-labelledby="about-cta-title"
      >
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#193e2d] px-6 py-10 text-[#faf8f1] sm:px-10 md:flex md:items-center md:justify-between md:gap-10 md:px-12 md:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-52 -z-10 h-120 w-120 rounded-full border border-white/10 shadow-[0_0_0_36px_#ffffff06,0_0_0_72px_#ffffff04]"
          />
          <div>
            <p className={`${eyebrow} text-[#d3e2ad]`}>YOUR NEXT STEP</p>
            <h2
              id="about-cta-title"
              className={`${heading} mt-3 text-[clamp(34px,7vw,56px)]`}
            >
              A fuller table starts with a plan.
            </h2>
            <p className="mt-3 max-w-127.5 text-[#dce6db]">
              Explore the food plan concepts and see how AjoBasket is designed
              to work.
            </p>
          </div>
          <div className="mt-7 flex shrink-0 flex-wrap gap-4 md:mt-0 md:flex-col md:items-start">
            <Link
              to="/packages"
              className="inline-flex min-h-14 items-center justify-center gap-5 rounded-lg bg-[#e8bd70] px-6 py-4 text-sm font-bold text-[#19382a] transition-colors hover:bg-[#f2d49b] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore food plans <AboutIcon name="arrow" />
            </Link>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#faf8f1] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              How it works <AboutIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
