import React, { useState } from 'react';
import './Chatflows.css';

const channels = ['Web Chat', 'Mobile Chat', 'Facebook Messenger'];
const types = ['Live chat', 'Welcome bot', 'Qualify leads', 'Customer support bot'];
export default function Chatflows({ onInstallTracking, onCreateChatflow, trackingCode = '' }) {
  const [tab, setTab] = useState(channels[0]);
  const [banner, setBanner] = useState(true);
  const [modal, setModal] = useState('');
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState({channel: channels[0], type: types[0], name: '', message: 'Hi! How can we help you?'});
  const [flows, setFlows] = useState([]);
  const [notice, setNotice] = useState('');
  const update = (key, value) => setDraft(d => ({...d, [key]: value}));
  const start = () => {setDraft({channel: tab, type: types[0], name: '', message: 'Hi! How can we help you?'}); setStep(1); setModal('create');};
  const save = async () => {
    if (!draft.name.trim() || !draft.message.trim()) return;
    try {
      if (onCreateChatflow) await onCreateChatflow(draft);
      setFlows(f => [...f, {...draft, id: Date.now(), enabled: false}]);
      setTab(draft.channel); setModal(''); setNotice('Chatflow draft created.');
    } catch { setNotice('Unable to create chatflow. Please try again.'); }
  };
  const visible = flows.filter(f => f.channel === tab);
  return <section className="cf-page">
    {tab === channels[0] && banner && <div className="cf-banner"><strong>Install your tracking code</strong><button className="cf-x" aria-label="Dismiss banner" onClick={() => setBanner(false)}>×</button><div className="cf-banner-row"><span>You’ll need to install the tracking code on your website, so we know where your chatflow should appear.</span><button className="cf-btn cf-small" onClick={() => onInstallTracking ? onInstallTracking() : setModal('tracking')}>Get tracking code ↗</button></div></div>}
    <header className="cf-header"><div className="cf-title"><h1>Chatflows</h1><button className="cf-btn cf-primary" onClick={start}>Create chatflow</button></div><nav className="cf-tabs" aria-label="Chat channels">{channels.map(c => <button key={c} className={tab === c ? 'cf-selected' : ''} aria-pressed={tab === c} onClick={() => {setTab(c);setNotice('');}}>{c}</button>)}</nav></header>
    {notice && <div className="cf-notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message">×</button></div>}
    {visible.length === 0 ? <div className="cf-empty"><div><h2>Create your first chatflow</h2><p>With chatflows, you can create custom chat experiences for visitors on your website or Facebook pages—with as little or as much automation as you need. Create a simple welcome message to greet visitors and direct them to your live team, or build bots to help qualify leads or support customers.</p></div><div className="cf-image-space" aria-hidden="true" /></div> : <div className="cf-list"><table><thead><tr><th>Name</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead><tbody>{visible.map(f => <tr key={f.id}><td>{f.name}</td><td>{f.type}</td><td>Draft</td><td><button className="cf-link" onClick={() => setFlows(all => all.filter(x => x.id !== f.id))}>Delete local draft</button></td></tr>)}</tbody></table></div>}
    {modal && <div className="cf-overlay" onClick={() => setModal('')}><div className="cf-dialog" role="dialog" aria-modal="true" aria-label={modal === 'tracking' ? 'Tracking code' : 'Create chatflow'} onClick={e => e.stopPropagation()}><header><h2>{modal === 'tracking' ? 'Install your tracking code' : 'Create chatflow'}</h2><button className="cf-x" onClick={() => setModal('')} aria-label="Close">×</button></header><div className="cf-dialog-body">
    {modal === 'tracking' ? <><p>Install your website tracking code before publishing a web chatflow.</p>{trackingCode ? <><textarea readOnly value={trackingCode}/><button className="cf-btn" onClick={async () => {try {await navigator.clipboard.writeText(trackingCode);setNotice('Tracking code copied.');setModal('');} catch {setNotice('Copy failed. Select the code manually.');}}}>Copy tracking code</button></> : <p>Tracking code is not configured. Connect your tracking service to enable this feature.</p>}</> : <><small>Step {step} of 3</small>{step === 1 ? <><h3>Choose a channel</h3>{channels.map(c => <label className="cf-choice" key={c}><input type="radio" name="channel" checked={draft.channel === c} onChange={() => update('channel',c)}/>{c}</label>)}</> : step === 2 ? <><h3>Choose a chatflow type</h3>{types.map(t => <label className="cf-choice" key={t}><input type="radio" name="type" checked={draft.type === t} onChange={() => update('type',t)}/>{t}</label>)}</> : <><h3>Configure your chatflow</h3><label>Chatflow name *<input value={draft.name} onChange={e => update('name',e.target.value)}/></label><label>Welcome message *<textarea value={draft.message} onChange={e => update('message',e.target.value)}/></label></>}</>}
    </div><footer><button className="cf-btn" onClick={() => modal === 'create' && step > 1 ? setStep(s => s-1) : setModal('')}>{modal === 'create' && step > 1 ? 'Back' : 'Close'}</button>{modal === 'create' && <button className="cf-btn cf-primary" disabled={step === 3 && (!draft.name.trim() || !draft.message.trim())} onClick={() => step < 3 ? setStep(s => s+1) : save()}>{step < 3 ? 'Next' : 'Create draft'}</button>}</footer></div></div>}
  </section>;
}
