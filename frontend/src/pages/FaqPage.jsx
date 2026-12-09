import { useState } from "react";
import { Link, useLoaderData } from "react-router-dom";

const container =
  "mx-auto w-[calc(100%_-_36px)] max-w-[1280px] md:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]";
const heading = "font-serif font-normal leading-[1.04] tracking-[-0.055em]";
const eyebrow = "text-[11px] font-bold uppercase tracking-[0.14em]";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1752e]";

function FaqIcon({ name, className = "h-5 w-5" }) {
  const paths = {
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    basket: (
      <>
        <path d="M3 10h18l-2 10H5L3 10Zm4 0 5-7 5 7M9 14v3m6-3v3M2 10h20" />
      </>
    ),
    steps: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="3" />
        <path d="m7 8 1 1 2-2m3 1h4M7 13l1 1 2-2m3 1h4m-10 5h10" />
      </>
    ),
    message: (
      <path d="M20 11a8 8 0 0 1-8 8 9 9 0 0 1-4-.9L3 20l1.8-5A8 8 0 1 1 20 11ZM8 11h.01M12 11h.01M16 11h.01" />
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5m0-9h.01" />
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
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function ResourceLink({ to, icon, title, description }) {
  return (
    <Link
      to={to}
      className={`group flex items-center gap-3 rounded-xl border border-[#d9dfd0] bg-[#fffdf8] p-4 transition-colors hover:border-[#5c8052] hover:bg-[#eff1e6] ${focus}`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8eddf] text-[#28563d]">
        <FaqIcon name={icon} />
      </span>
      <span className="min-w-0 flex-1">
        <strong className="block text-sm text-[#19382a]">{title}</strong>
        <span className="mt-1 block text-xs leading-relaxed text-[#5b655b]">
          {description}
        </span>
      </span>
      <FaqIcon
        name="arrow"
        className="h-4 w-4 shrink-0 text-[#28563d] transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}

export function FaqPage() {
  const questions = useLoaderData();
  const items = Array.isArray(questions) ? questions : [];
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = items.filter((item) =>
    `${item.question ?? ""} ${item.answer ?? ""}`.toLowerCase().includes(term),
  );

  return (
    <div className="overflow-hidden bg-[#faf8f1] font-sans text-base leading-relaxed text-[#19382a]">
      {/* Hero */}
      <section
        aria-labelledby="faq-title"
        className="relative isolate overflow-hidden bg-[#193e2d] text-[#faf8f1]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-44 h-120 w-120 rounded-full border border-[#d6e3ab]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 h-120 w-120 rounded-full border border-[#d6e3ab]/10"
        />
        <div
          className={`${container} relative py-14 text-center sm:py-20 lg:py-24`}
        >
          <p
            className={`${eyebrow} inline-flex items-center gap-2 text-[#d6e3ab]`}
          >
            <span className="h-2 w-2 rounded-full bg-[#e8bd70]" /> THE AJOBASKET
            HELP CENTRE
          </p>
          <h1
            id="faq-title"
            className={`${heading} mx-auto mt-5 max-w-4xl text-[clamp(48px,9vw,88px)]`}
          >
            Good questions.
            <br />
            <em className="font-normal text-[#d6e3ab]">Clear answers.</em>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-[#dce6db] sm:text-lg">
            Everything we can share about food packages, contributions and
            receiving your provisions, all in one place.
          </p>
          <a
            href="#faq-questions"
            className={`mt-8 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#e8bd70] px-6 py-3 text-sm font-bold text-[#19382a] transition-colors hover:bg-[#f0d18f] ${focus}`}
          >
            Explore questions <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      {/* Searchable, accessible native accordion */}
      <section
        id="faq-questions"
        aria-labelledby="questions-title"
        className={`${container} scroll-mt-24 py-12 md:py-20`}
      >
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.6fr)] lg:gap-16 xl:gap-24">
          <aside className="lg:sticky lg:top-24">
            <p className={`${eyebrow} text-[#5c8052]`}>HERE TO HELP</p>
            <h2 className={`${heading} mt-3 text-[clamp(34px,6vw,52px)]`}>
              Plan with a little more confidence.
            </h2>
            <p className="mt-4 text-[#5b655b]">
              Get to know AjoBasket before choosing a food plan. Package and
              service information will be updated as it is confirmed.
            </p>
            <div className="mt-7 space-y-3">
              <ResourceLink
                to="/packages"
                icon="basket"
                title="Explore food packages"
                description="See the catalogue and planned details."
              />
              <ResourceLink
                to="/how-it-works"
                icon="steps"
                title="How it works"
                description="Understand the three stages of a plan."
              />
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#eff1e6] p-4 text-sm text-[#465b46]">
              <FaqIcon name="info" className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                We will publish confirmed prices, schedules and fulfilment
                arrangements when they are ready.
              </p>
            </div>
          </aside>
          <div className="min-w-0">
            <p className={`${eyebrow} text-[#5c8052]`}>
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2
              id="questions-title"
              className={`${heading} mt-2 text-[clamp(32px,5vw,48px)]`}
            >
              What would you like to know?
            </h2>
            <div
              role="search"
              aria-label="Search frequently asked questions"
              className="relative mt-6"
            >
              <label htmlFor="faq-search" className="sr-only">
                Search questions and answers
              </label>
              <FaqIcon
                name="search"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#5c8052]"
              />
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search questions or keywords..."
                className="min-h-14 w-full rounded-xl border border-[#d9dfd0] bg-[#fffdf8] py-4 pl-12 pr-14 text-base text-[#19382a] outline-none placeholder:text-[#6d776a] focus:border-[#28563d] focus:ring-2 focus:ring-[#28563d]/20"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className={`absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#28563d] hover:bg-[#eff1e6] ${focus}`}
                >
                  <FaqIcon name="close" className="h-4 w-4" />
                </button>
              )}
            </div>
            <p
              aria-live="polite"
              className="mb-4 mt-3 text-xs font-medium text-[#5b655b]"
            >
              {results.length} {results.length === 1 ? "question" : "questions"}
              {term ? " found" : " available"}
            </p>
            <div className="space-y-3">
              {results.map((item, index) => (
                <details
                  key={item.question ?? index}
                  className="group rounded-xl border border-[#d9dfd0] bg-[#fffdf8] transition-colors hover:border-[#a7bc78] open:border-[#5c8052]"
                >
                  <summary
                    className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-5 text-left [&::-webkit-details-marker]:hidden sm:px-6 ${focus}`}
                  >
                    <span className="text-base font-semibold leading-snug text-[#19382a] sm:text-lg">
                      {item.question}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8eddf] text-[#28563d] transition-colors group-open:bg-[#28563d] group-open:text-white">
                      <FaqIcon
                        name="plus"
                        className="h-4 w-4 group-open:hidden"
                      />
                      <FaqIcon
                        name="minus"
                        className="hidden h-4 w-4 group-open:block"
                      />
                    </span>
                  </summary>
                  <div className="px-5 pb-6 sm:px-6">
                    <div className="border-t border-[#e3e7db] pt-4">
                      <p className="whitespace-pre-line text-sm leading-7 text-[#5b655b] sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </details>
              ))}
              {results.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#bdcbb3] bg-[#fffdf8] p-8 text-center sm:p-12">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e8eddf] text-[#28563d]">
                    <FaqIcon name="search" className="h-6 w-6" />
                  </span>
                  <h3 className={`${heading} mt-4 text-3xl`}>
                    {term ? "No matching questions." : "Questions coming soon."}
                  </h3>
                  <p className="mt-3 text-sm text-[#5b655b]">
                    {term
                      ? "Try another keyword or browse all questions."
                      : "Frequently asked questions will appear here once available."}
                  </p>
                  {term && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className={`mt-5 rounded-lg bg-[#28563d] px-5 py-3 text-sm font-bold text-white hover:bg-[#19382a] ${focus}`}
                    >
                      View all questions
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section
        className={`${container} pb-12 md:pb-20`}
        aria-labelledby="faq-next-title"
      >
        <div className="grid items-center gap-8 rounded-2xl bg-[#e7d6ae] p-7 md:grid-cols-[1fr_auto] md:p-12 lg:p-16">
          <div>
            <p className={`${eyebrow} text-[#465b46]`}>YOUR NEXT STEP</p>
            <h2
              id="faq-next-title"
              className={`${heading} mt-3 text-[clamp(36px,6vw,58px)]`}
            >
              A fuller table starts
              <br className="hidden sm:block" /> with a plan.
            </h2>
            <p className="mt-4 max-w-lg text-[#465b46]">
              Discover how food packages and instalment contributions fit
              together, at a pace you can plan for.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <Link
              to="/packages"
              className={`inline-flex min-h-14 items-center gap-4 rounded-lg bg-[#28563d] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#19382a] ${focus}`}
            >
              Explore food packages <FaqIcon name="arrow" />
            </Link>
            <Link
              to="/how-it-works"
              className={`inline-flex items-center gap-2 text-sm font-bold underline-offset-4 hover:underline ${focus}`}
            >
              See how it works <FaqIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
