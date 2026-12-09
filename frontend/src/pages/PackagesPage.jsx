import { Link, useLoaderData } from "react-router-dom";

const container =
  "mx-auto w-[calc(100%_-_36px)] max-w-[1280px] md:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]";
const heading = "font-serif font-normal leading-[1.04] tracking-[-0.055em]";
const eyebrow = "text-[11px] font-bold uppercase tracking-[0.14em]";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1752e]";

function PackageIcon({ name, className = "h-6 w-6" }) {
  const paths = {
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    basket: (
      <>
        <path d="M3 10h18l-2 10H5L3 10Zm4 0 5-7 5 7M9 14v3m6-3v3M2 10h20" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="3" />
        <path d="M3 9h18m-6 4h6v4h-6a2 2 0 0 1 0-4Z" />
      </>
    ),
    box: (
      <path d="m3 8 9-5 9 5v9l-9 5-9-5V8Zm0 0 9 5 9-5M12 13v9M7.5 5.5l9 5" />
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5m0-9h.01" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 3C9 3 4 8 4 14a6 6 0 0 0 6 6c6 0 11-5 11-16ZM3 21l12-12" />
      </>
    ),
    list: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 8h6m-6 4h6m-6 4h4" />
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

const planningDetails = [
  {
    icon: "basket",
    title: "What's in your basket",
    text: "The food items and quantities included in each confirmed package.",
  },
  {
    icon: "wallet",
    title: "What you'll contribute",
    text: "The package price and the instalment amounts required.",
  },
  {
    icon: "calendar",
    title: "When to contribute",
    text: "The contribution schedule and important plan milestones.",
  },
  {
    icon: "box",
    title: "How you'll receive it",
    text: "The delivery or collection arrangements for your provisions.",
  },
];

function FoodPhoto() {
  return (
    <figure className="m-0 overflow-hidden rounded-2xl bg-[#e7d6ae]">
      <div className="relative isolate overflow-hidden">
        <img
          src="/images/beans.webp"
          alt="Several varieties of dried beans displayed in wooden spoons"
          width="1200"
          height="800"
          fetchPriority="high"
          decoding="async"
          className="aspect-4/3 w-full object-cover md:aspect-5/4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#10291b]/90 via-[#10291b]/10 to-transparent"
        />
        <span className="absolute left-5 top-5 rounded-full bg-[#fffdf8] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#19382a]">
          Illustrative food photography
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6 text-[#faf8f1] sm:p-8">
          <p className={`${eyebrow} mb-3 text-[#e8bd70]`}>THE ESSENTIALS</p>
          <p className={`${heading} text-[clamp(32px,5vw,54px)]`}>
            Good food.
            <br />A little forward planning.
          </p>
        </div>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-[11px] text-[#514e3d] sm:px-5">
        <span>Not a confirmed package</span>
        <a
          href="https://unsplash.com/photos/oD7H_J-vJm4"
          target="_blank"
          rel="noreferrer"
          className={`underline underline-offset-2 ${focus}`}
        >
          Photo by Tijana Drndarski / Unsplash
        </a>
      </figcaption>
    </figure>
  );
}

export function PackagesPage() {
  const catalogue = useLoaderData();
  const details = Array.isArray(catalogue?.details) ? catalogue.details : [];

  return (
    <main className="overflow-hidden bg-[#faf8f1] font-sans text-base leading-relaxed text-[#19382a]">
      {/* Hero */}
      <section
        className={`${container} grid items-center gap-9 py-10 md:grid-cols-2 md:gap-12 md:py-16 xl:gap-20 xl:py-20`}
        aria-labelledby="packages-title"
      >
        <div>
          <p className={`${eyebrow} flex items-center gap-2`}>
            <span className="h-2 w-2 rounded-full bg-[#a7bc78]" /> THE AJOBASKET
            COLLECTION
          </p>
          <h1
            id="packages-title"
            className={`${heading} mt-5 text-[clamp(44px,10vw,74px)] md:text-[clamp(48px,6vw,84px)]`}
          >
            Food for your home.
            <br />
            <em className="font-normal text-[#5c8052]">
              A plan for your budget.
            </em>
          </h1>
          <p className="mt-6 max-w-120 text-[clamp(16px,1.5vw,20px)] text-[#5b655b]">
            Explore a more considered way to prepare for everyday essentials and
            special occasions, with defined food packages and contributions over
            time.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#package-catalogue"
              className={`inline-flex min-h-14 items-center justify-center gap-4 rounded-lg bg-[#28563d] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#19382a] ${focus}`}
            >
              Explore the catalogue <span aria-hidden="true">↓</span>
            </a>
            <Link
              to="/how-it-works"
              className={`inline-flex items-center gap-2 text-sm font-bold hover:underline hover:underline-offset-4 ${focus}`}
            >
              How it works <PackageIcon name="arrow" className="h-5 w-5" />
            </Link>
          </div>
          <div className="mt-7 flex max-w-115 items-start gap-3 rounded-xl border border-[#d9dfd0] bg-[#eff1e6] p-4">
            <PackageIcon
              name="info"
              className="mt-0.5 h-5 w-5 shrink-0 text-[#28563d]"
            />
            <p className="text-sm text-[#465b46]">
              <strong>Catalogue in preparation.</strong> Confirmed contents,
              prices and contribution schedules will be published when ready.
            </p>
          </div>
        </div>
        <FoodPhoto />
      </section>

      {/* Dynamic catalogue: retains the existing route loader contract. */}
      <section
        id="package-catalogue"
        className="scroll-mt-24 border-y border-[#dee2d4] bg-[#eff1e6]"
        aria-labelledby="catalogue-title"
      >
        <div className={`${container} py-12 md:py-20`}>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className={eyebrow}>THE FOOD PLAN CATALOGUE</p>
              <h2
                id="catalogue-title"
                className={`${heading} mt-3 text-[clamp(38px,8vw,62px)]`}
              >
                {catalogue?.title ?? "Food packages"}
              </h2>
            </div>
            <p className="max-w-97.5 text-[#5b655b]">
              Here is the information being prepared for the catalogue. We are
              not presenting examples as available packages.
            </p>
          </div>
          <div className="grid overflow-hidden rounded-2xl border border-[#d9dfd0] bg-[#fffdf8] md:grid-cols-[0.8fr_1.2fr]">
            <div className="relative isolate flex flex-col justify-between overflow-hidden bg-[#193e2d] p-7 text-[#faf8f1] sm:p-10">
              <div
                aria-hidden="true"
                className="absolute -bottom-28 -right-28 -z-10 h-80 w-80 rounded-full border border-white/10 shadow-[0_0_0_32px_#ffffff08,0_0_0_64px_#ffffff06]"
              />
              <div>
                <p
                  className={`${eyebrow} flex items-center gap-2 text-[#d3e2ad]`}
                >
                  <span className="h-2 w-2 rounded-full bg-[#e8bd70]" />{" "}
                  CATALOGUE INFORMATION
                </p>
                <PackageIcon
                  name="basket"
                  className="mt-8 h-16 w-16 text-[#e8bd70]"
                />
                <h3 className={`${heading} mt-6 text-[clamp(30px,5vw,46px)]`}>
                  Clarity before
                  <br />
                  you commit.
                </h3>
                <p className="mt-4 max-w-[320px] text-sm text-[#dce6db]">
                  Know what you are planning for, how contributions work and how
                  you will receive your food.
                </p>
              </div>
              <span className="mt-8 text-xs text-[#d3e2ad]">
                Package information will be shared once confirmed.
              </span>
            </div>
            <div className="p-6 sm:p-9">
              <h3 className="text-xl font-semibold tracking-tight">
                Catalogue details
              </h3>
              <p className="mt-2 text-sm text-[#5b655b]">
                The current information from AjoBasket.
              </p>
              {details.length > 0 ? (
                <dl className="mt-5 divide-y divide-[#e1e4d9] border-y border-[#e1e4d9]">
                  {details.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5"
                    >
                      <dt className="flex items-start gap-3 font-semibold">
                        <PackageIcon
                          name="list"
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#5c8052]"
                        />
                        {detail.label}
                      </dt>
                      <dd className="ml-8 w-fit max-w-full wrap-break-word rounded-lg bg-[#eff1e6] px-3 py-1.5 text-sm text-[#465b46] sm:ml-0 sm:max-w-[55%] sm:text-right">
                        {detail.status}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-6 rounded-xl border border-[#d9dfd0] bg-[#faf8f1] p-5 text-sm text-[#5b655b]">
                  Catalogue details are not available yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What a confirmed plan will include */}
      <section
        className={`${container} py-12 md:py-20`}
        aria-labelledby="planning-title"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className={eyebrow}>BEFORE YOU CHOOSE</p>
            <h2
              id="planning-title"
              className={`${heading} mt-3 text-[clamp(38px,8vw,62px)]`}
            >
              Everything in view.
            </h2>
          </div>
          <p className="max-w-92.5 text-[#5b655b]">
            These are the details to look for once confirmed food packages are
            published.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {planningDetails.map((item, index) => (
            <article
              key={item.icon}
              className="group rounded-2xl border border-[#d9dfd0] bg-[#fffdf8] p-6 transition-colors hover:border-[#8ca184] sm:p-7"
            >
              <div className="mb-6 flex items-start justify-between gap-2">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#e8eddf] text-[#28563d]">
                  <PackageIcon name={item.icon} className="h-7 w-7" />
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs font-bold tracking-widest text-[#63735f]"
                >
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-xl font-semibold leading-tight tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-[#5b655b]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Next step */}
      <section
        className={`${container} pb-12 md:pb-20`}
        aria-labelledby="packages-next-title"
      >
        <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-2xl bg-[#193e2d] p-7 text-[#faf8f1] sm:p-10 md:grid-cols-[1fr_auto] xl:p-14">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-40 -z-10 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_30px_#ffffff08,0_0_0_60px_#ffffff06]"
          />
          <div>
            <p className={`${eyebrow} text-[#d3e2ad]`}>A LITTLE AT A TIME</p>
            <h2
              id="packages-next-title"
              className={`${heading} mt-3 text-[clamp(34px,7vw,58px)]`}
            >
              One basket.
              <br />
              <em className="font-normal text-[#d6e3ab]">
                Three simple steps.
              </em>
            </h2>
            <p className="mt-4 max-w-122.5 text-[#dce6db]">
              Discover how choosing a food package, contributing over time and
              receiving your provisions fit together.
            </p>
          </div>
          <Link
            to="/how-it-works"
            className={`inline-flex min-h-14 w-fit items-center justify-center gap-5 rounded-lg bg-[#e8bd70] px-6 py-4 text-sm font-bold text-[#19382a] transition-colors hover:bg-[#f1d096] ${focus}`}
          >
            See how it works <PackageIcon name="arrow" className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
