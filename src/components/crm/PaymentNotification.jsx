import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './PaymentNotification.css';

export default function PaymentNotification({ onSetup, delay = 900 }) {
  const [mode, setMode] = useState('hidden');
  useEffect(() => {
    const timer = setTimeout(() => setMode('offer'), delay);
    return () => clearTimeout(timer);
  }, [delay]);
  useEffect(() => {
    if (mode !== 'success') return;
    const timer = setTimeout(() => setMode('hidden'), 6000);
    return () => clearTimeout(timer);
  }, [mode]);
  if (mode === 'hidden') return null;
  const success = mode === 'success';
  return createPortal(
    <aside className={'pay-notice'+(success?' pay-notice-success':'')} role="status" aria-live="polite">
      <div className="pay-notice-art" aria-hidden="true">
        {success ? <svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="68" fill="#d4eeeb"/><circle cx="75" cy="75" r="57" fill="#9edbd6"/><circle cx="75" cy="75" r="48" fill="#61d1c6" stroke="#32586b" strokeWidth="6" strokeDasharray="260 20"/><path d="m53 76 15 15 31-33" fill="none" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/></svg> : <svg viewBox="0 0 180 180" fill="none" stroke="#34596b" strokeWidth="2"><path d="M18 157h145"/><rect x="42" y="93" width="85" height="49" rx="5" fill="#fff"/><path d="M78 142v12m-15 1h34"/><path d="M52 108h62m-62 12h48m-48 10h35" stroke="#9eb9c7"/><rect x="82" y="32" width="54" height="33" rx="4" fill="#1ab3ad" transform="rotate(-15 82 32)"/><path d="m88 44 45-12" stroke="white"/><rect x="27" y="58" width="37" height="26" rx="4" fill="#fff0ce"/><path d="M32 68h25m-20 8h16"/><path d="m137 82 8 8 18-22" stroke="#00a896" strokeWidth="5"/><path d="M48 42 72 19l20 5-24 23z" fill="#c7dceb"/><path d="M48 42v13l20 5V47m0 13 24-23V24"/><circle cx="31" cy="105" r="5" fill="#ffae72"/><path d="M147 150v-20m0 8-10-10m10 7 10-12" stroke="#16876e" strokeWidth="4"/><path d="M139 142h16l-3 14h-10z" fill="#ff855d"/></svg>}
      </div>
      <div className="pay-notice-copy">
        <button type="button" className="pay-notice-close" aria-label="Close notification" onClick={() => setMode('hidden')}>×</button>
        <h3>{success?'Payments reminder set!':'Collect payments with Alchemize'}</h3>
        <p>{success?'You’ll receive a reminder the next time you visit this page.':'Get paid with the tools you already use. Collect payments from contacts, deals, forms, meetings, and more.'}</p>
        {!success && <div className="pay-notice-actions"><button type="button" className="pay-notice-primary" onClick={() => { if (onSetup) {setMode('hidden'); onSetup();} else setMode('setup'); }}>Set up payments</button><button type="button" className="pay-notice-secondary" onClick={() => setMode('success')}>Remind me later</button></div>}
        {mode === 'setup' && <p className="pay-notice-help">Payment setup is not connected yet. Connect your payment provider to continue.</p>}
      </div>
    </aside>, document.body
  );
}
