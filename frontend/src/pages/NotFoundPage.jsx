import { Link } from "react-router-dom";
import { Icon } from "../components/Icon.jsx";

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
