import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DashboardInput } from "../../components/dashboard/DashboardPrimitives.jsx";
import { DashboardPageHeading } from "../../components/dashboard/DashboardPageParts.jsx";
import { getFaqItems } from "../../data/marketingContent.js";

export function HelpCentrePage() {
  const [query, setQuery] = useState("");
  const questions = useMemo(() => getFaqItems(), []);
  const results = questions.filter((item) =>
    `${item.question} ${item.answer}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="dashboard-page">
      <DashboardPageHeading
        action={
          <Link className="dashboard-button dashboard-button--secondary" to="/how-it-works">
            How it works <span aria-hidden="true">→</span>
          </Link>
        }
        description="Find answers about food packages, contributions, and receiving your provisions."
        title="Help Centre"
      />

      <div className="dashboard-help-layout">
        <aside className="dashboard-help-aside">
          <p className="dashboard-eyebrow">NEED A QUICK ANSWER?</p>
          <h3>Start with a question.</h3>
          <p className="dashboard-muted">
            These answers are shared with the public AjoBasket help centre.
            Package prices, schedules, and service areas will be updated when
            confirmed.
          </p>
          <Link className="dashboard-text-link" to="/how-it-works">
            Read how it works <span aria-hidden="true">→</span>
          </Link>
        </aside>

        <section aria-labelledby="dashboard-help-questions" className="dashboard-help-main">
          <h3 id="dashboard-help-questions">Frequently asked questions</h3>
          <DashboardInput
            id="dashboard-faq-search"
            label="Search questions"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by topic or keyword"
            type="search"
            value={query}
          />
          <p aria-live="polite" className="dashboard-muted dashboard-help-count">
            {results.length} {results.length === 1 ? "answer" : "answers"}
          </p>
          <div className="dashboard-faq-list">
            {results.length ? (
              results.map((item) => (
                <details className="dashboard-faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))
            ) : (
              <p className="dashboard-muted" role="status">
                No questions match “{query}”. Try another search.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
