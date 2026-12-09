import { Link } from "react-router-dom";
import { ArrowLink } from "../components/ArrowLink.jsx";
import { BasketArt } from "../components/BasketArt.jsx";
import { Icon, PlatformMark } from "../components/Icon.jsx";
import { StockPhoto } from "../components/StockPhoto.jsx";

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

