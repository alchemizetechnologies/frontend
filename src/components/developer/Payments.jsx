import React, { useState } from 'react';
import './Payments.css';

const faqs = [
 ['What documents do I need?', 'Business verification information and Stripe account details are required.'],
 ['How much does it cost?', 'Review the illustrative platform and processing fees below. Actual fees depend on your provider and region.'],
 ['How do payouts work?', 'Payouts follow the schedule configured in your Stripe account.'],
 ['Can payments fit my billing model?', 'Supported payment methods can be used for invoices, quotes and payment links.']
];
const methods = ['Credit and debit cards','Apple Pay','Google Pay','Klarna','Affirm','ACH','PADs','BACS','SEPA Direct Debit'];
export default function Payments({onConnectStripe, onCreateStripeAccount, onManualPayment, onLearnMore} = {}) {
 const [activeFaq,setActiveFaq]=useState(null);
 const [modal,setModal]=useState('');
 const [notice,setNotice]=useState('');
 const [records,setRecords]=useState([]);
 const [form,setForm]=useState({customer:'',amount:'',currency:'USD',method:'Bank transfer',reference:''});
 const open=(callback,type)=> callback ? callback() : setModal(type);
 const update=(e)=>setForm(f=>({...f,[e.target.name]:e.target.value}));
 const save=(e)=>{e.preventDefault(); if(!form.customer.trim() || !Number.isFinite(Number(form.amount)) || Number(form.amount)<=0)return; setRecords(r=>[...r,{...form,id:Date.now()}]);setModal('');setNotice('Manual payment recorded in this session. No money was transferred.');setForm({customer:'',amount:'',currency:'USD',method:'Bank transfer',reference:''});};
 return <div className="payments-page"><div className="payments-content">
 <div className="payments-brand"><span className="payments-stripe-logo" aria-hidden="true">S</span> Stripe</div>
 <h1>Get paid faster, right inside alchemizetechnologies</h1>
 <p className="payments-description">Connect Stripe to collect payments from quotes, contracts, invoices, and payment links — all within Revenue Hub. <button className="payments-link" onClick={()=>open(onLearnMore,'learn')}>Learn more ↗</button></p>
 <button className="payments-primary payments-connect-btn" onClick={()=>open(onConnectStripe,'connect')}>Connect with Stripe</button>
 <div className="payments-links"><p>Don't have a Stripe account? <button className="payments-link" onClick={()=>open(onCreateStripeAccount,'account')}>Create account ↗</button></p><p>Need another way to collect payments? <button className="payments-link" onClick={()=>open(onManualPayment,'manual')}>Create a manual payment.</button></p></div>
 {notice && <div className="payments-notice" role="status">{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss">×</button></div>}
 <hr/><h3>Commonly asked questions</h3>
 <div className="payments-faq-grid">{faqs.map(([q,a],i)=><button key={q} className={'payments-faq-button '+(activeFaq===i?'selected':'')} aria-expanded={activeFaq===i} onClick={()=>setActiveFaq(activeFaq===i?null:i)}><span>✦</span>{q}</button>)}</div>
 {activeFaq!==null && <div className="payments-faq-answer">{faqs[activeFaq][1]}</div>}
 <div className="payments-fees">{[['♢','Platform fee','0.75%','ACH not capped'],['▱','Credit/debit processing fees','2.9%','+ $0.30 per transaction and $15 per dispute'],['▤','ACH processing fees','0.8%','Max of $5 per transaction']].map(([icon,title,rate,desc])=><article className="payments-fee-card" key={title}><div className="payments-fee-title"><span>{icon}</span><strong>{title}</strong></div><h2>{rate}</h2><p>{desc}</p></article>)}
 <article className="payments-fee-card payments-method-card"><div className="payments-fee-title"><span>▣</span><strong>Payment methods</strong></div><div className="payments-methods">{methods.map(m=><span key={m}>{m}</span>)}</div></article></div>
 <small className="payments-muted">Illustrative fees from the supplied design; not a live pricing quote.</small>
 {records.length>0&&<section className="payments-records"><h3>Manual payments (session only)</h3>{records.map(r=><p key={r.id}>{r.customer} — {r.currency} {Number(r.amount).toFixed(2)} · {r.method}</p>)}</section>}
 </div>{modal&&<div className="payments-overlay" onClick={()=>setModal('')}><section className="payments-dialog" role="dialog" aria-modal="true" aria-label="Payment setup" onClick={e=>e.stopPropagation()}><button className="payments-close" onClick={()=>setModal('')} aria-label="Close">×</button>
 {modal==='manual'?<><h2>Create a manual payment</h2><p>Record a payment received outside the platform.</p><form onSubmit={save}><label>Customer<input name="customer" value={form.customer} onChange={update} required/></label><label>Amount<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={update} required/></label><label>Currency<select name="currency" value={form.currency} onChange={update}>{['USD','INR','EUR','GBP'].map(c=><option key={c}>{c}</option>)}</select></label><label>Payment method<select name="method" value={form.method} onChange={update}>{['Bank transfer','Cash','Cheque','Other'].map(c=><option key={c}>{c}</option>)}</select></label><label>Reference (optional)<input name="reference" value={form.reference} onChange={update}/></label><button className="payments-primary" type="submit">Record payment</button></form></>:<><h2>{modal==='connect'?'Connect with Stripe':modal==='account'?'Create a Stripe account':'About online payments'}</h2><p>{modal==='learn'?'Connect a payment provider to collect customer payments through your revenue tools.':'Stripe onboarding requires a secure backend integration. No account has been connected or created in this demo.'}</p><button className="payments-primary" onClick={()=>setModal('')}>Close</button></>}
 </section></div>}</div>;
}
