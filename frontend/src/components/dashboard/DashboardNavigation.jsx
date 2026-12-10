import { Link, NavLink } from "react-router-dom";
import { BrandMark, Icon } from "../Icon.jsx";

function DashboardNavSections({ sections, collapsed = false }) {
  return sections.map((section) => (
    <section className="dashboard-nav-section" key={section.label}>
      {section.label && (
        <h2 className="dashboard-nav-heading">{section.label}</h2>
      )}
      <ul className="dashboard-nav-list">
        {section.items.map((item) => (
          <li key={item.to}>
            <NavLink
              className="dashboard-nav-link"
              end={item.end ?? item.to === "/account"}
              title={collapsed ? item.label : undefined}
              to={item.to}
            >
              {item.icon && (
                <Icon
                  className="dashboard-nav-icon"
                  name={item.icon}
                  size={18}
                />
              )}
              <span className="dashboard-nav-label">{item.label}</span>
              {item.count != null && (
                <span className="dashboard-nav-count">{item.count}</span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  ));
}

function DashboardBrand({ to }) {
  return (
    <Link className="dashboard-brand" aria-label="AjoBasket dashboard" to={to}>
      <BrandMark />
      <span className="dashboard-brand-name">
        Ajo<span className="dashboard-brand-accent">Basket</span>
      </span>
    </Link>
  );
}

export function DashboardSidebar({
  sections,
  brandTo = "/account",
  collapsed = false,
  footer,
  onToggleCollapse,
}) {
  return (
    <>
      <aside
        aria-label="Customer dashboard"
        className={`dashboard-sidebar${collapsed ? " dashboard-sidebar--collapsed" : ""}`}
      >
        <div className="dashboard-sidebar-brand-row">
          <DashboardBrand to={brandTo} />
          {onToggleCollapse && (
            <button
              aria-expanded={!collapsed}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="dashboard-sidebar-toggle"
              onClick={onToggleCollapse}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              type="button"
            >
              <Icon name={collapsed ? "chevron-right" : "chevron-left"} size={18} />
            </button>
          )}
        </div>
        <nav aria-label="Dashboard navigation" className="dashboard-sidebar-nav">
          <DashboardNavSections collapsed={collapsed} sections={sections} />
        </nav>
        {footer && <div className="dashboard-sidebar-footer">{footer}</div>}
      </aside>

      <details className="dashboard-mobile-navigation">
        <summary>
          <span className="dashboard-mobile-brand">
            <BrandMark />
            AjoBasket
          </span>
          <span className="dashboard-mobile-menu-label">
            Menu <Icon name="menu" size={20} />
          </span>
        </summary>
        <nav
          aria-label="Dashboard navigation"
          className="dashboard-mobile-panel"
        >
          <DashboardNavSections sections={sections} />
          {footer && <div className="dashboard-sidebar-footer">{footer}</div>}
        </nav>
      </details>
    </>
  );
}

export function DashboardTopbar({
  actions,
  className = "",
  children,
  title,
}) {
  return (
    <header className={`dashboard-topbar ${className}`.trim()}>
      <div className="dashboard-topbar-title">
        {title && <h1>{title}</h1>}
        {children}
      </div>
      {actions && <div className="dashboard-topbar-tools">{actions}</div>}
    </header>
  );
}
