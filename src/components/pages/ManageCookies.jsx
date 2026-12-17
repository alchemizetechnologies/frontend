import { useState } from "react";
import "./ManageCookies.css";

const preferenceKey = "alchemize-cookie-preferences";
const optionalCookies = [
  {
    id: "analytics",
    title: "Analytics cookies",
    description: "Help us understand which pages are useful and how visitors use the site.",
  },
  {
    id: "personalization",
    title: "Personalization cookies",
    description: "Remember choices such as language and preferences to tailor your experience.",
  },
  {
    id: "marketing",
    title: "Marketing cookies",
    description: "May be used to measure campaigns and show more relevant information.",
  },
];

function readPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) || "{}");
    return Object.fromEntries(optionalCookies.map(({ id }) => [id, saved[id] === true]));
  } catch {
    return Object.fromEntries(optionalCookies.map(({ id }) => [id, false]));
  }
}

export default function ManageCookies() {
  const [preferences, setPreferences] = useState(readPreferences);
  const [saved, setSaved] = useState(false);

  const savePreferences = (next) => {
    setPreferences(next);
    try {
      localStorage.setItem(preferenceKey, JSON.stringify({
        ...next,
        necessary: true,
        updatedAt: new Date().toISOString(),
      }));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  };

  const updatePreference = (id, value) => {
    setPreferences((current) => ({ ...current, [id]: value }));
    setSaved(false);
  };

  return (
    <main className="cookies-page">
      <section className="cookies-hero">
        <span>YOUR PRIVACY CONTROLS</span>
        <h1>Manage Cookies</h1>
        <p>Choose which optional cookies Alchemize Technologies may use on this browser.</p>
      </section>

      <div className="cookies-content">
        <div className="cookies-intro">
          <strong>Your choices are saved on this device.</strong>
          <p>Necessary cookies support core site features and cannot be switched off here. Optional cookies stay off unless you enable them.</p>
        </div>

        <section className="cookie-choice cookie-choice-locked">
          <div><h2>Necessary cookies</h2><p>Required for security, navigation, and basic site functionality.</p></div>
          <span className="cookie-always-on">Always active</span>
        </section>

        {optionalCookies.map(({ id, title, description }) => (
          <label className="cookie-choice" key={id}>
            <span className="cookie-copy"><h2>{title}</h2><p>{description}</p></span>
            <input
              type="checkbox"
              checked={preferences[id]}
              onChange={(event) => updatePreference(id, event.target.checked)}
              aria-label={title}
            />
          </label>
        ))}

        <div className="cookies-actions">
          <button type="button" className="cookies-secondary" onClick={() => savePreferences({ analytics: false, personalization: false, marketing: false })}>Reject optional</button>
          <button type="button" className="cookies-secondary" onClick={() => savePreferences({ analytics: true, personalization: true, marketing: true })}>Accept all</button>
          <button type="button" className="cookies-primary" onClick={() => savePreferences(preferences)}>Save my choices</button>
        </div>
        <p className="cookies-status" role="status">{saved ? "Your cookie preferences have been saved." : "You can return to this page any time to update your choices."}</p>
        <a className="cookies-policy-link" href="/privacy-policy">Read our Privacy Policy</a>
      </div>
    </main>
  );
}
