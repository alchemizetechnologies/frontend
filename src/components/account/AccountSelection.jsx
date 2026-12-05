import { Link, Navigate } from "react-router-dom";
import { readCurrentAccount } from "./accountStorage";
import "./AccountSelection.css";

export default function AccountSelection() {
  const account = readCurrentAccount();

  if (!account?.accountCreated || !account.accountNumber) {
    return <Navigate to="/onboarding/role" replace />;
  }

  const accountName = account.name || account.email;
  const accountId = account.sub || account.email;
  const destination = `/workspace/${encodeURIComponent(account.accountNumber)}/dashboard`;

  return (
    <main className="account-selection-page">
      <header className="account-selection-header">
        <span className="account-selection-mark" aria-hidden="true">A</span>
        <span className="account-selection-brand">Alchemize</span>
      </header>

      <section className="account-selection-content" aria-labelledby="account-selection-title">
        <p className="account-selection-eyebrow">Account overview</p>
        <h1 id="account-selection-title">Welcome back</h1>
        <p className="account-selection-intro">Your account details are below. Click to open your workspace.</p>

        <Link className="account-selection-card" to={destination}>
          <span className="account-selection-avatar" aria-hidden="true">
            {accountName.charAt(0).toUpperCase()}
          </span>
          <span className="account-selection-details">
            <strong className="account-selection-name">{accountName}</strong>
            <span><b>Account ID:</b> {accountId}</span>
            <span><b>Serial number:</b> {account.accountNumber}</span>
          </span>
          <span className="account-selection-arrow" aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
