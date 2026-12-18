import { useState } from "react";
import { Link } from "react-router-dom";
import "./WebinarRegistration.css";

const upcomingEvents = [
  ["05 Jan, Tue, 9:30 PM", "1 h", "Inbound Agent", "https://watch.getcontrast.io/register/hubspot-admins-inbound-agent"],
  ["12 Jan, Tue, 9:30 PM", "1 h", "Critical Thinking", "https://watch.getcontrast.io/register/hubspot-admins-critical-thinking"],
  ["19 Jan, Tue, 9:30 PM", "1 h", "Audit Log", "https://watch.getcontrast.io/register/hubspot-admins-audit-log"],
  ["26 Jan, Tue, 9:30 PM", "1 h", "HubSQL", "https://watch.getcontrast.io/register/hubspot-admins-hubsql"],
  ["02 Feb, Tue, 9:30 PM", "1 h", "Navigation Customization", "https://watch.getcontrast.io/register/hubspot-admins-navigation-customization"],
  ["09 Feb, Tue, 9:30 PM", "1 h", "Agents as Users", "https://watch.getcontrast.io/register/hubspot-admins-agents-as-users"],
];

export default function WebinarRegistration() {
  const [form, setForm] = useState({ email: "", firstName: "", lastName: "" });
  const [submitted, setSubmitted] = useState(false);

  function submit(event) {
    event.preventDefault();
    try {
      const registrations = JSON.parse(localStorage.getItem("alchemize-webinar-rsvps") || "[]");
      localStorage.setItem("alchemize-webinar-rsvps", JSON.stringify([
        ...registrations,
        { ...form, event: "inbound-agent", registeredAt: new Date().toISOString() },
      ]));
    } catch {
      // The confirmation still works if local storage is unavailable.
    }
    setSubmitted(true);
  }

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  return (
    <main className="webinar-page">
      <header className="webinar-header">
        <Link className="webinar-wordmark" to="/dashboard" aria-label="Alchemize Technologies home">
          alchemizetechnologies
        </Link>
        <span>Admins Center</span>
      </header>

      <section className="webinar-hero">
        <div className="webinar-copy">
          <span className="webinar-kicker"><i /> Upcoming webinar</span>
          <h1>Inbound Agent</h1>
          <p className="webinar-date">Tuesday, January 5 <span>·</span> 11:00 AM ET</p>
          <p className="webinar-lead">
            Inbound Agent is now in public beta. See how it engages, qualifies, and books meetings
            with high-intent website visitors, even when your team is offline.
          </p>
          <p>
            Join <strong>Keegan Otter, Senior Product Strategy Manager at alchemizetechnologies</strong>,
            for a product demo, a look at the roadmap, and answers to your questions.
          </p>
          <div className="webinar-illustration" aria-hidden="true">
            <svg viewBox="0 0 440 330" fill="none">
              <path d="M38 275 214 171l190 109-183 44L38 275Z" fill="#FCE7D9" />
              <rect x="107" y="71" width="218" height="154" rx="18" fill="#fff" stroke="#253A4A" strokeWidth="5" />
              <path d="M130 101h172M130 127h103M130 153h146" stroke="#D4E0E4" strokeWidth="8" strokeLinecap="round" />
              <circle cx="274" cy="174" r="35" fill="#FFF0CF" stroke="#A00062" strokeWidth="4" />
              <path d="m260 167 24-12v38l-24-12h-8v-14h8Zm0 14 7 15h12l-7-15" stroke="#F04B19" strokeWidth="4" strokeLinejoin="round" />
              <path d="M72 72c0-22 18-40 40-40s40 18 40 40v9H72v-9Z" fill="#04A99A" />
              <path d="M92 81v-9a20 20 0 0 1 40 0v9" stroke="#253A4A" strokeWidth="5" />
              <path d="M92 82v33M132 82v33" stroke="#253A4A" strokeWidth="5" strokeLinecap="round" />
              <circle cx="112" cy="57" r="8" fill="#fff" />
              <path d="M337 92h27m-13-13v27M74 192h25m-12-12v25" stroke="#F04B19" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <aside className="webinar-form-card">
          {submitted ? (
            <div className="webinar-success" role="status">
              <span aria-hidden="true">✓</span>
              <h2>You’re on the list, {form.firstName}.</h2>
              <p>Your seat request has been saved. Webinar registration is a local preview and no email was sent.</p>
              <Link to="/dashboard">Back to Alchemize</Link>
            </div>
          ) : (
            <>
              <h2>Save your seat</h2>
              <p className="webinar-form-intro">Join us for the live demo and bring your questions.</p>
              <form onSubmit={submit}>
                <label>Email <span>*</span><input type="email" autoComplete="email" required value={form.email} onChange={update("email")} /></label>
                <div className="webinar-name-fields">
                  <label>First Name <span>*</span><input autoComplete="given-name" required value={form.firstName} onChange={update("firstName")} /></label>
                  <label>Last Name <span>*</span><input autoComplete="family-name" required value={form.lastName} onChange={update("lastName")} /></label>
                </div>
                <p className="webinar-privacy">
                  alchemizetechnologies will use your information to contact you about this webinar and relevant products and services. You can unsubscribe at any time. Read our <Link to="/privacy-policy">Privacy Policy</Link>.
                </p>
                <p className="webinar-third-party">
                  Registration is hosted with Contrast. By submitting, you agree that your details may be shared with Contrast to manage this event. See its <a href="https://help.getcontrast.io/en/articles/5650538-privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a> and <a href="https://help.getcontrast.io/en/articles/5563362-terms-of-use" target="_blank" rel="noreferrer">Terms of Service</a>.
                </p>
                <label className="webinar-consent"><input type="checkbox" required /> I agree to the event registration terms above.</label>
                <button className="webinar-submit" type="submit">Save my seat</button>
              </form>
            </>
          )}
        </aside>
      </section>

      <section className="webinar-speaker">
        <div className="webinar-speaker-avatar" aria-hidden="true">KO</div>
        <div><span>Meet your speaker</span><h2>Keegan Otter</h2><p>Senior Product Strategy Manager · alchemizetechnologies</p></div>
      </section>

      <section className="webinar-events">
        <div className="webinar-events-heading">
          <div><span>More from Alchemize Admins</span><h2>Upcoming events</h2></div>
          <a href="https://www.getcontrast.io/?utm_source=hubspot-admins&amp;utm_medium=powered-by&amp;utm_campaign=embed-organic&amp;utm_content=upcoming-widget" target="_blank" rel="noreferrer">Powered by Contrast ↗</a>
        </div>
        <div className="webinar-event-list">
          {upcomingEvents.map(([date, duration, title, url]) => (
            <article className="webinar-event" key={title}>
              <span className="webinar-event-date">{date} <i>•</i> {duration}</span>
              <h3>{title}</h3>
              <a className="webinar-event-register" href={url} target="_blank" rel="noreferrer">Register <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <footer className="webinar-footer">
        <Link className="webinar-wordmark" to="/dashboard">alchemizetechnologies</Link>
        <p>Copyright © 2026 alchemizetechnologies Technologies</p>
        <nav aria-label="Legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/manage-cookies">Manage Cookies</Link>
        </nav>
      </footer>
    </main>
  );
}
