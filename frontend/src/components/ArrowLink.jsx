import { Link } from "react-router-dom";
import { Icon } from "./Icon.jsx";

export function ArrowLink({ to, children, className = "" }) {
  return (
    <Link className={`ledger-text-link ${className}`} to={to}>
      {children}
      <Icon name="arrow" size={18} />
    </Link>
  );
}
