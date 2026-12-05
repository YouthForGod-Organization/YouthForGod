// Summarizes registration prices and links to the hosted Zeffy checkout.
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { conference } from "../../data/conference";
import "./Registration.scss";

const eventHighlights = [
  { label: "Dates", value: conference.dates },
  { label: "Location", value: conference.location },
];

export function RegistrationPage() {
  return (
    <>
      <Header />
      <main className="registration">
        <section className="registration__hero">
          <p className="registration__eyebrow">Youth for God Conference {conference.year}</p>
          <h1>Secure Your Spot</h1>
          <div className="registration__highlights">
            {eventHighlights.map((item) => (
              <div key={item.label} className="registration__highlight">
                <span className="registration__highlight-label">
                  {item.label}
                </span>
                <span className="registration__highlight-value">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="registration__checkout" aria-labelledby="registration-heading">
          <div className="container">
            <h2 id="registration-heading">Conference registration</h2>
            <div className="registration__pricing">
              <article className="registration__price-card" aria-labelledby="early-bird-heading">
                <h3 id="early-bird-heading">Early bird</h3>
                <p className="registration__price">$40</p>
                <p>Through December 31, 2026</p>
              </article>
              <article className="registration__price-card" aria-labelledby="general-heading">
                <h3 id="general-heading">General registration</h3>
                <p className="registration__price">$60</p>
                <p>Starting January 1, 2027</p>
              </article>
            </div>
            <div className="registration__action">
              <a
                className="registration__button"
                href="https://www.zeffy.com/en-US/ticketing/live-as-light"
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="registration-provider-note"
              >
                Register on Zeffy
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                  <path d="M5 19 19 5M5 5h14v14" />
                </svg>
              </a>
              <p id="registration-provider-note">
                Registration and payment handled by Zeffy. Opens in a new tab.
              </p>
            </div>
            <p className="registration__refund-disclaimer">
              Please review current pricing, registration deadlines and refund terms in the registration form.
            </p>
            <p className="registration__support">
              Need help? Email <a href="mailto:contact@youth4god.org">contact@youth4god.org</a>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default RegistrationPage;
