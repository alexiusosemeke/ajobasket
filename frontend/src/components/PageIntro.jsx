export function PageIntro({ title, children }) {
  return (
    <section className="ledger-page-intro site-container">
      <h1>{title}</h1>
      <p>{children}</p>
    </section>
  );
}
