import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import {
  DashboardButton,
  DashboardInput,
} from "../../components/dashboard/DashboardPrimitives.jsx";
import { DashboardPageHeading } from "../../components/dashboard/DashboardPageParts.jsx";
import { Icon } from "../../components/Icon.jsx";
import { getFaqItems } from "../../data/marketingContent.js";

function FaqAccordionItem({ item, isOpen, onToggle }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="border-b border-dashboard-line">
      <button
        aria-expanded={isOpen}
        className="flex min-h-13 w-full items-center justify-between gap-4 py-4 text-left font-semibold text-dashboard-forest transition-colors duration-150 hover:text-dashboard-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashboard-harvest"
        onClick={onToggle}
        type="button"
      >
        <span>{item.question}</span>
        <Icon
          className={`shrink-0 text-dashboard-sage transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? "rotate-180" : ""}`}
          name="chevron-down"
          size={18}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            className="overflow-hidden"
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="max-w-[70ch] pb-4 text-sm leading-relaxed text-dashboard-copy">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function HelpCentrePage() {
  const [query, setQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState(null);
  const questions = useMemo(() => getFaqItems(), []);
  const results = questions.filter((item) =>
    `${item.question} ${item.answer}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div>
      <DashboardPageHeading
        action={
          <DashboardButton to="/how-it-works" variant="secondary">
            How it works <span aria-hidden="true">→</span>
          </DashboardButton>
        }
        description="Find answers about food packages, contributions, and receiving your provisions."
        title="Help Centre"
      />

      <div className="grid items-start gap-8 md:grid-cols-[0.75fr_1.5fr] lg:gap-12">
        <aside className="grid justify-items-start gap-3 border-l-[3px] border-dashboard-harvest py-1 pl-4">
          <p className="text-[11px] font-bold tracking-[0.09em] text-dashboard-sage uppercase">
            NEED A QUICK ANSWER?
          </p>
          <h2 className="font-display text-lg font-semibold text-dashboard-forest">
            Start with a question.
          </h2>
          <p className="text-[13px] leading-relaxed text-dashboard-copy">
            These answers are shared with the public AjoBasket help centre.
            Package prices, schedules, and service areas will be updated when
            confirmed.
          </p>
          <Link
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-dashboard-green hover:text-dashboard-forest hover:underline hover:underline-offset-4"
            to="/how-it-works"
          >
            Read how it works <span aria-hidden="true">→</span>
          </Link>
        </aside>

        <section aria-labelledby="dashboard-help-questions" className="min-w-0">
          <h2
            className="mb-4 font-display text-lg font-semibold text-dashboard-forest"
            id="dashboard-help-questions"
          >
            Frequently asked questions
          </h2>

          <div className="flex items-end gap-2">
            <div className="flex-1">
              <DashboardInput
                id="dashboard-faq-search"
                label="Search questions"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by topic or keyword"
                type="search"
                value={query}
              />
            </div>
            {query && (
              <DashboardButton
                onClick={() => setQuery("")}
                size="regular"
                variant="secondary"
              >
                Clear
              </DashboardButton>
            )}
          </div>

          <p aria-live="polite" className="my-3 text-xs text-dashboard-copy">
            {results.length} {results.length === 1 ? "answer" : "answers"}
          </p>

          <div className="border-t border-dashboard-line">
            {results.length ? (
              results.map((item) => (
                <FaqAccordionItem
                  isOpen={openQuestion === item.question}
                  item={item}
                  key={item.question}
                  onToggle={() =>
                    setOpenQuestion((prev) =>
                      prev === item.question ? null : item.question,
                    )
                  }
                />
              ))
            ) : (
              <p className="py-4 text-sm text-dashboard-copy" role="status">
                No questions match “{query}”. Try another search.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
