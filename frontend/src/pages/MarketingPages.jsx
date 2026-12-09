import { Link, useLoaderData } from "react-router-dom";
import { Icon, PlatformMark } from "../components/Icon.jsx";

function PageIntro({ title, children }) {
  return (
    <section className="ledger-page-intro site-container">
      <h1>{title}</h1>
      <p>{children}</p>
    </section>
  );
}

function ArrowLink({ to, children, className = "" }) {
  return (
    <Link className={`ledger-text-link ${className}`} to={to}>
      {children}
      <Icon name="arrow" size={18} />
    </Link>
  );
}

function StockPhoto({
  src,
  alt,
  caption,
  photographer,
  photoUrl,
  width,
  height,
  className = "",
  loading = "lazy",
}) {
  return (
    <figure className={`ledger-photo ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={loading === "eager" ? "high" : undefined}
        decoding="async"
      />
      <figcaption>
        <span className="ledger-photo-caption">{caption}</span>
        <a href={photoUrl} target="_blank" rel="noreferrer">
          Photo by {photographer} / Unsplash
        </a>
      </figcaption>
    </figure>
  );
}

function BasketArt({ pantry = false, instance = "hero" }) {
  const id = `basket-${instance}`;
  return (
    <svg
      className="ajo-art"
      viewBox="0 0 600 460"
      role="img"
      aria-label={
        pantry
          ? "Illustration of pantry provisions in a woven basket"
          : "Illustration of a woven basket filled with food provisions"
      }
    >
      <defs>
        <pattern
          id={`${id}-weave`}
          width="24"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <rect width="24" height="20" fill="#c88d43" />
          <path d="M0 4h24M0 14h24" stroke="#edba70" strokeWidth="6" />
          <path
            d="M6 0v20M18 0v20"
            stroke="#9a602c"
            strokeWidth="2"
            opacity=".6"
          />
        </pattern>
        <linearGradient id={`${id}-sack`} x1="0" x2="1">
          <stop stopColor="#dfbb87" />
          <stop offset=".48" stopColor="#f3d9a7" />
          <stop offset="1" stopColor="#b78651" />
        </linearGradient>
        <linearGradient id={`${id}-oil`} x1="0" x2="1">
          <stop stopColor="#b87516" />
          <stop offset=".45" stopColor="#ffd068" />
          <stop offset="1" stopColor="#d08b20" />
        </linearGradient>
        <clipPath id={`${id}-basket`}>
          <path d="M103 294Q300 278 497 294L461 407Q300 448 139 407Z" />
        </clipPath>
      </defs>
      <ellipse
        cx="300"
        cy="430"
        rx="211"
        ry="15"
        fill="#15291c"
        opacity=".18"
      />
      <path
        d="M108 304C110 143 179 95 300 95S490 143 492 304"
        fill="none"
        stroke="#9c632d"
        strokeWidth="22"
      />
      <path
        d="M108 304C110 143 179 95 300 95S490 143 492 304"
        fill="none"
        stroke="#e7b46e"
        strokeWidth="13"
        strokeDasharray="5 4"
      />
      <ellipse cx="300" cy="302" rx="197" ry="45" fill="#825127" />
      <g transform="rotate(-9 224 225)">
        <path
          d="M161 108 175 89 189 99 205 89 220 99 239 89 255 99 269 89 283 110 295 306Q223 333 149 306Z"
          fill={`url(#${id}-sack)`}
          stroke="#a97744"
          strokeWidth="2"
        />
        <path d="M172 117h99M166 125h111" stroke="#ad7e4f" strokeWidth="2" />
        <rect x="165" y="155" width="111" height="108" rx="3" fill="#f7ead0" />
        <path d="M165 173h111M165 247h111" stroke="#ab6539" strokeWidth="3" />
        <text
          x="220"
          y="194"
          textAnchor="middle"
          fill="#315642"
          fontSize="12"
          fontWeight="700"
          letterSpacing="2"
        >
          AJOBASKET
        </text>
        <text
          x="220"
          y="226"
          textAnchor="middle"
          fill="#315642"
          fontSize="29"
          fontFamily="Georgia,serif"
          fontWeight="bold"
        >
          {pantry ? "BEANS" : "RICE"}
        </text>
        <path
          d="M198 237q22-17 44 0"
          stroke="#a56b38"
          strokeWidth="2"
          fill="none"
        />
      </g>
      <g transform="rotate(8 365 220)">
        <rect x="343" y="89" width="46" height="24" rx="4" fill="#385d3b" />
        <path
          d="M349 112h34v30q0 12 18 23t14 39v101q0 16-16 16h-66q-16 0-16-16V204q-4-28 14-39t18-23Z"
          fill={`url(#${id}-oil)`}
          stroke="#a06d25"
          strokeWidth="2"
        />
        <path
          d="M330 187h72M330 194h72M330 201h72"
          stroke="#f5c557"
          strokeWidth="3"
        />
        <rect x="319" y="215" width="94" height="65" fill="#f8edce" />
        <text
          x="366"
          y="238"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#315642"
        >
          COOKING
        </text>
        <text
          x="366"
          y="261"
          textAnchor="middle"
          fontSize="22"
          fontFamily="Georgia,serif"
          fill="#315642"
        >
          Oil
        </text>
      </g>
      <g fill="#477447">
        <path d="M430 288Q385 206 416 174Q450 203 448 276Z" />
        <path d="M440 284Q439 184 490 165Q491 227 456 288Z" />
        <path d="M447 288Q491 221 528 231Q506 280 460 298Z" />
      </g>
      <path
        d="M448 287 420 190M449 289 483 181M450 292 513 240"
        stroke="#9dae65"
        strokeWidth="2"
        fill="none"
      />
      <g transform="rotate(-7 124 278)">
        <rect x="89" y="229" width="70" height="93" rx="7" fill="#eac77a" />
        <rect x="94" y="240" width="60" height="56" rx="2" fill="#ad5839" />
        <text
          x="124"
          y="263"
          textAnchor="middle"
          fontSize="10"
          fill="#fff0ce"
          fontWeight="700"
        >
          PANTRY
        </text>
        <text x="124" y="278" textAnchor="middle" fontSize="10" fill="#fff0ce">
          STAPLES
        </text>
      </g>
      <g>
        <circle cx="278" cy="299" r="32" fill="#b54430" />
        <circle cx="324" cy="289" r="37" fill="#cb5739" />
        <circle cx="373" cy="307" r="30" fill="#a83b2b" />
        <path
          d="m308 254 14 12 19-8-10 15 9 9-17-4-15 5 7-14Z"
          fill="#46663b"
        />
        <path d="m265 268 13 10 14-7-6 12 6 8-14-3-12 4 6-11Z" fill="#46663b" />
      </g>
      <path
        d="M103 294Q300 278 497 294L461 407Q300 448 139 407Z"
        fill={`url(#${id}-weave)`}
        stroke="#8e5829"
        strokeWidth="3"
      />
      <g
        clipPath={`url(#${id}-basket)`}
        fill="none"
        stroke="#f2cb90"
        strokeWidth="3"
        opacity=".7"
      >
        <path d="M90 320Q300 369 510 320M90 347Q300 396 510 347M90 374Q300 423 510 374M90 401Q300 450 510 401" />
      </g>
      <path
        d="M103 296Q300 350 497 296"
        fill="none"
        stroke="#875025"
        strokeWidth="19"
        strokeLinecap="round"
      />
      <path
        d="M103 294Q300 348 497 294"
        fill="none"
        stroke="#e4af63"
        strokeWidth="11"
        strokeDasharray="5 3"
        strokeLinecap="round"
      />
      <rect x="251" y="353" width="98" height="45" rx="5" fill="#315642" />
      <text
        x="300"
        y="380"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="#f7efdb"
      >
        ajo<tspan fill="#e4b56a">basket</tspan>
      </text>
    </svg>
  );
}

export function HomePage() {
  return (
    <>
      <div className="ajo-home">
        <section
          className="ajo-hero site-container"
          aria-labelledby="ajo-title"
        >
          <div className="ajo-hero-copy">
            <p className="ajo-eyebrow">
              <span className="ajo-dot" /> Food planning, made simple
            </p>
            <h1 id="ajo-title">
              A little today.
              <br />A fuller table <em>tomorrow.</em>
            </h1>
            <p className="ajo-lead">
              Plan for the food your household needs. Contribute monthly toward
              a basket of provisions, from everyday essentials to festive
              favourites.
            </p>
            <div className="ajo-actions">
              <Link className="ajo-btn ajo-primary" to="/packages">
                Explore food plans <Icon name="arrow" size={18} />
              </Link>
              <Link className="ajo-text-link" to="/how-it-works">
                How it works <Icon name="arrow" size={18} />
              </Link>
            </div>
            <p className="ajo-hero-note">
              <span aria-hidden="true">i</span> We’re preparing our first plans.
              Contents, contribution amounts and dates will be announced once
              confirmed.
            </p>
          </div>
          <div className="ajo-hero-visual">
            <div className="ajo-visual-top">
              <span>The AjoBasket collection</span>
              <span>Food plan concept</span>
            </div>
            <div className="ajo-visual-title">
              Good food.
              <br />
              <i>Good things ahead.</i>
            </div>
            <span className="ajo-spark" aria-hidden="true">
              ✳
            </span>
            <BasketArt />
            <div className="ajo-visual-bottom">
              <span>Illustrative food basket</span>
              <span>Plan concept only</span>
            </div>
          </div>
        </section>
        <div className="ajo-strip">
          <div className="site-container ajo-strip-inner">
            <span>
              <b>01</b> Choose a food plan
            </span>
            <i />
            <span>
              <b>02</b> Contribute over time
            </span>
            <i />
            <span>
              <b>03</b> Receive your provisions
            </span>
          </div>
        </div>
        <section
          className="site-container ajo-section"
          aria-labelledby="ajo-plans"
        >
          <div className="ajo-section-head">
            <div>
              <p className="ajo-eyebrow">The food plan collection</p>
              <h2 id="ajo-plans">
                What are you
                <br />
                planning for?
              </h2>
            </div>
            <p>
              Big celebrations or the things you need every day. Choose a food
              goal that fits your household.
            </p>
          </div>
          <div className="ajo-plans">
            <Link className="ajo-plan" to="/packages">
              <div className="ajo-plan-art ajo-festive">
                <span className="ajo-plan-label">
                  The festive collection · concept
                </span>
                <span className="ajo-plan-index">01</span>
                <BasketArt instance="festive" />
              </div>
              <div className="ajo-plan-content">
                <div>
                  <p className="ajo-status">Illustrative plan</p>
                  <h3>Christmas food basket</h3>
                  <p>
                    Picture rice, pantry staples and celebration favourites
                    around your table.
                  </p>
                </div>
                <span className="ajo-round">
                  <Icon name="arrow" size={20} />
                </span>
              </div>
            </Link>
            <Link className="ajo-plan" to="/packages">
              <div className="ajo-plan-art ajo-pantry">
                <span className="ajo-plan-label">
                  The everyday collection · concept
                </span>
                <span className="ajo-plan-index">02</span>
                <BasketArt pantry instance="pantry" />
              </div>
              <div className="ajo-plan-content">
                <div>
                  <p className="ajo-status">Illustrative plan</p>
                  <h3>Home provisions</h3>
                  <p>
                    Plan ahead for the everyday essentials your household
                    depends on.
                  </p>
                </div>
                <span className="ajo-round">
                  <Icon name="arrow" size={20} />
                </span>
              </div>
            </Link>
          </div>
          <p className="ajo-disclosure">
            Illustrative baskets only. Final contents, contribution amounts and
            fulfilment dates are not yet confirmed.
          </p>
        </section>
        <section className="ajo-how" aria-labelledby="ajo-how-title">
          <div className="site-container ajo-section">
            <div className="ajo-section-head">
              <div>
                <p className="ajo-eyebrow">How it works</p>
                <h2 id="ajo-how-title">
                  Three simple steps.
                  <br />
                  One food goal.
                </h2>
              </div>
              <Link className="ajo-text-link" to="/how-it-works">
                See the full process <Icon name="arrow" size={18} />
              </Link>
            </div>
            <ol className="ajo-steps">
              <li>
                <span className="ajo-step-icon">
                  <Icon name="basket" size={25} />
                </span>
                <span className="ajo-step-number">01</span>
                <h3>Choose your basket</h3>
                <p>Pick a food plan for your home or a special occasion.</p>
              </li>
              <li>
                <span className="ajo-step-icon">
                  <Icon name="calendar" size={25} />
                </span>
                <span className="ajo-step-number">02</span>
                <h3>Contribute monthly</h3>
                <p>Spread the cost of provisions over regular instalments.</p>
              </li>
              <li>
                <span className="ajo-step-icon">
                  <Icon name="check" size={25} />
                </span>
                <span className="ajo-step-number">03</span>
                <h3>Receive your food</h3>
                <p>
                  Get your planned basket through the confirmed delivery or
                  collection option.
                </p>
              </li>
            </ol>
          </div>
        </section>
      </div>

      <section className="ledger-editorial site-container">
        <StockPhoto
          className="editorial-photo"
          src="/images/beans.webp"
          alt="Several varieties of dried beans displayed in wooden spoons."
          caption="Illustrative market photography"
          photographer="Tijana Drndarski"
          photoUrl="https://unsplash.com/photos/oD7H_J-vJm4"
          width={1200}
          height={800}
        />
        <div className="ledger-editorial-copy">
          <h2>Give everyday provisions a place in the plan.</h2>
          <p>
            AjoBasket brings a defined food package and instalment contributions
            together, so people can prepare for essential provisions over time.
          </p>
          <ArrowLink to="/how-it-works">
            See how the plan comes together
          </ArrowLink>
        </div>
      </section>

      <section className="audience-ledger">
        <div className="site-container audience-ledger-inner">
          <div className="audience-ledger-heading">
            <h2>Planning for a home, or for a wider community.</h2>
            <p>
              AjoBasket is being built around people who want a clearer way to
              prepare for essential food.
            </p>
          </div>
          <dl className="audience-records">
            <div>
              <dt>Individuals and households</dt>
              <dd>
                Plan for the people and provisions that matter in your home.
              </dd>
            </div>
            <div>
              <dt>Organisations</dt>
              <dd>
                Organisations are also in scope; specific package and service
                options will be shared once confirmed.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="app-ledger app-showcase" id="mobile-app">
        <div className="site-container app-ledger-inner">
          <div className="app-ledger-copy">
            <span className="app-label">
              <span></span> THE AJOBASKET APP
            </span>
            <h2>Your food plan, in your hands.</h2>
            <p>
              Keep your goal in view, follow your contributions, and stay up to
              date on your plan—wherever the day takes you.
            </p>
            <div className="app-benefits">
              <div>
                <span>✓</span>See your plan at a glance
              </div>
              <div>
                <span>✓</span>Track contributions over time
              </div>
              <div>
                <span>✓</span>Know what comes next
              </div>
            </div>
            <div
              className="platform-list"
              aria-label="Planned mobile platforms"
            >
              <div className="platform-entry">
                <PlatformMark platform="ios" />
                <span>
                  <small>DESIGNED FOR</small>
                  <strong>iPhone</strong>
                </span>
              </div>
              <div className="platform-entry">
                <PlatformMark platform="android" />
                <span>
                  <small>COMING TO</small>
                  <strong>Android</strong>
                </span>
              </div>
            </div>
            <p className="app-availability">
              App availability and store links will be announced when the app is
              ready.
            </p>
          </div>

          <figure className="app-device-stage">
            <div className="app-orbit app-orbit-one"></div>
            <div className="app-orbit app-orbit-two"></div>
            <div className="app-device app-device-premium">
              <div className="app-device-page">
                <div className="device-status">
                  <span>9:41</span>
                  <span>●●●　◖　▰</span>
                </div>
                <div className="device-topline">
                  <span className="device-logo">
                    <span>◒</span> ajo<span>basket</span>
                  </span>
                  <span className="device-avatar">A</span>
                </div>
                <div className="device-greeting">
                  <small>GOOD MORNING</small>
                  <strong>Amaka 👋</strong>
                  <span>Your plans are growing.</span>
                </div>
                <div className="device-plan-card">
                  <div className="device-plan-head">
                    <span>PLAN OVERVIEW</span>
                    <span className="device-live-dot">● EXAMPLE</span>
                  </div>
                  <strong>Christmas Basket</strong>
                  <span className="device-plan-caption">
                    A little closer to a joyful table.
                  </span>
                  <div className="device-progress">
                    <span></span>
                  </div>
                  <div className="device-progress-meta">
                    <span>Sample progress</span>
                    <b>60%</b>
                  </div>
                  <div className="device-plan-foot">
                    <span>Monthly contribution</span>
                    <strong>
                      ₦20,000 <small>/ month</small>
                    </strong>
                  </div>
                </div>
                <div className="device-next">
                  <span className="device-calendar">▦</span>
                  <div>
                    <small>PLAN MILESTONE</small>
                    <strong>Next contribution</strong>
                  </div>
                  <span className="device-next-arrow">›</span>
                </div>
                <div className="device-section-title">
                  <strong>Your basket</strong>
                  <span>View all</span>
                </div>
                <div className="device-basket-items">
                  <span>🍚</span>
                  <div>
                    <strong>Golden Sella Rice</strong>
                    <small>50 kg · festive staple</small>
                  </div>
                  <b>✓</b>
                </div>
                <div className="device-tabbar">
                  <span>
                    ⌂<small>Home</small>
                  </span>
                  <span>
                    ▤<small>My plans</small>
                  </span>
                  <span>
                    ◷<small>Activity</small>
                  </span>
                  <span>
                    ☻<small>Profile</small>
                  </span>
                </div>
              </div>
            </div>
            <div className="device-float-card">
              <span>✦</span>
              <div>
                <small>YOU’RE MAKING PROGRESS</small>
                <strong>One step at a time.</strong>
              </div>
            </div>
            <figcaption>
              Illustrative app concept. Sample plan and amounts are not current
              offers.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="ledger-final-cta site-container">
        <div>
          <h2>See how the plan works.</h2>
          <p>
            Follow the steps from choosing a package to receiving provisions.
          </p>
        </div>
        <Link className="ledger-button ledger-button-light" to="/how-it-works">
          How AjoBasket works
          <Icon name="arrow" size={18} />
        </Link>
      </section>
    </>
  );
}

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
      <p
        className={`${heading} mt-6 max-w-[370px] text-[clamp(32px,5vw,48px)]`}
      >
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
      <div className="relative flex min-h-[142px] items-center justify-between overflow-hidden bg-[#e8eddf] p-6 sm:p-7">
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
          <p className="mt-6 max-w-[490px] text-[clamp(16px,1.5vw,20px)] leading-relaxed text-[#5b655b]">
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
              className="inline-flex items-center gap-2 text-sm font-bold hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1752e]"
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
            <p className="max-w-[365px] text-[#5b655b]">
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
            className="aspect-[4/3] w-full object-cover"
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
          <p className="mt-5 max-w-[490px] text-[#5b655b]">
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
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1752e] [&::-webkit-details-marker]:hidden">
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
            className="mt-7 inline-flex min-h-14 shrink-0 items-center justify-center gap-5 rounded-lg bg-[#e8bd70] px-6 py-4 text-sm font-bold text-[#19382a] transition hover:bg-[#f2d39a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:mt-0"
          >
            Explore food packages <ProcessIcon name="arrow" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export function PackagesPage() {
  const catalogue = useLoaderData();

  return (
    <>
      <PageIntro title="Explore food packages.">
        AjoBasket is preparing a catalogue of predefined food packages.
        Confirmed contents, prices, and contribution schedules will be shared
        when they are ready.
      </PageIntro>

      <section className="catalogue-ledger site-container">
        <div className="catalogue-ledger-copy">
          <h2>{catalogue.title}</h2>
          <p>
            Each package will show the information people need to plan with
            confidence. We are not listing examples as real packages.
          </p>
          <dl className="catalogue-details">
            {catalogue.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.status}</dd>
              </div>
            ))}
          </dl>
        </div>
        <StockPhoto
          className="catalogue-photo"
          src="/images/beans.webp"
          alt="Several varieties of dried beans displayed in wooden spoons."
          caption="Illustrative food photography"
          photographer="Tijana Drndarski"
          photoUrl="https://unsplash.com/photos/oD7H_J-vJm4"
          width={1200}
          height={800}
        />
      </section>

      <section className="catalogue-note site-container">
        <h2>Want to understand the approach first?</h2>
        <p>
          See how choosing a package, contributing over time, and receiving
          provisions fit together.
        </p>
        <Link className="ledger-button" to="/how-it-works">
          How it works
          <Icon name="arrow" size={18} />
        </Link>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro title="A more considered way to plan provisions.">
        AjoBasket is a food provisioning platform for people who want to plan
        ahead for essential food packages and pay in instalments.
      </PageIntro>

      <section className="about-ledger site-container">
        <div className="about-ledger-copy">
          <h2>Make room for what matters at home.</h2>
          <p>
            Planning for food can be easier when the goal is clear and the
            contributions are spread over time. AjoBasket brings those ideas
            together around predefined food packages.
          </p>
          <p>
            Individuals and households are at the heart of the service.
            Organisations are also in scope, with specific options to be
            confirmed.
          </p>
          <ArrowLink to="/how-it-works">See how AjoBasket works</ArrowLink>
        </div>
        <StockPhoto
          className="about-photo"
          src="/images/produce-market.webp"
          alt="A colourful display of fresh vegetables in a produce market."
          caption="Illustrative market photography"
          photographer="nrd"
          photoUrl="https://unsplash.com/photos/D6Tu_L3chLE"
          width={1400}
          height={1050}
        />
      </section>

      <section className="about-principles">
        <div className="site-container about-principles-inner">
          <h2>Built around everyday needs.</h2>
          <dl>
            <div>
              <dt>Plan with purpose</dt>
              <dd>Keep essential provisions in view before they are needed.</dd>
            </div>
            <div>
              <dt>Contribute over time</dt>
              <dd>Pay in instalments toward a planned food package.</dd>
            </div>
            <div>
              <dt>Make the handoff clear</dt>
              <dd>Plan to receive provisions by delivery or collection.</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

export function FaqPage() {
  const questions = useLoaderData();

  return (
    <>
      <PageIntro title="Questions about planning with AjoBasket?">
        Here is what we can share today, and what is still being worked out.
      </PageIntro>

      <section className="faq-ledger site-container">
        <div className="faq-ledger-aside">
          <h2>Clear answers, no guesswork.</h2>
          <p>
            Package and service details will be updated as they are confirmed.
          </p>
          <ArrowLink to="/packages">Explore food packages</ArrowLink>
        </div>
        <div className="faq-ledger-list">
          {questions.map((item) => (
            <details className="faq-ledger-item" key={item.question}>
              <summary>
                <span>{item.question}</span>
                <span aria-hidden="true" className="faq-ledger-toggle" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="ledger-message site-container">
      <Icon name="basket" size={32} />
      <h1>This page isn't in the plan.</h1>
      <p>That address may have changed, or the page may not exist.</p>
      <Link className="ledger-button" to="/">
        Return to AjoBasket
        <Icon name="arrow" size={18} />
      </Link>
    </section>
  );
}
