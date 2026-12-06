import { useEffect, useState } from "react";
import "./Contracts.css";

const features = [
  ["home", "One source of truth for what your customer actually bought", "The signed quote becomes a structured, living contract record, not a static PDF. Products, pricing, term dates, and contract value are captured in a CRM record the moment the deal closes, fully linked to the deal, company, and contacts."],
  ["money", "Track real revenue, not just closed-won deals", "Every contract includes a performance card showing TCV, ACV, MRR, ARR, term length, renewal date, and days to renewal, giving reps and leaders a live view of actual revenue."],
  ["refresh", "Manage mid-term changes from the contract", "Create a change quote or edit the contract directly for any mid-term adjustment. The platform automatically calculates proration for the remaining term and updates the contract once the change quote is accepted, with a full history of every revision."],
  ["document", "Never start a renewal from scratch again", "Renewal quotes inherit the current contract state, including every mid-term change, with one-time fees stripped out automatically. Use workflows and alerts to keep CSMs and leadership ahead of every upcoming renewal so nothing slips through."]
];
function ContractIcon({type}) {
 const paths={home:<><path d="m3 10 9-7 9 7M6 9v12h4v-6h4v6h4V9"/></>,money:<><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v12"/></>,refresh:<><path d="M20 7a9 9 0 0 0-15-1L3 9m0-6v6h6M4 17a9 9 0 0 0 15 1l2-3m0 6v-6h-6"/></>,document:<><path d="M6 3h8l5 5v13H5V3zm8 0v6h5M8 15l3 3 5-6"/></>};
 return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}
export default function Contracts() {
 const [modal,setModal]=useState(null);
 const [submitted,setSubmitted]=useState(false);
 const open=(type)=>{setSubmitted(false);setModal(type);};
 useEffect(()=>{if(!modal)return;const handler=e=>{if(e.key==='Escape')setModal(null);};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler);},[modal]);
 const learn=()=>document.getElementById('contracts-features')?.scrollIntoView({behavior:'smooth',block:'start'});
 return <div className="ct-page">
  <header className="ct-title">Contracts</header>
  <section className="ct-intro">
   <div className="ct-copy">
    <h1>Manage your revenue lifecycle with contracts</h1>
    <h2>Create and manage contracts directly</h2>
    <p>Contract creation, changes, renewals, and full audit history. Create and manage contracts independently, without starting from a quote. Apply for beta today.</p>
    <div className="ct-actions"><button className="ct-primary" onClick={()=>open('beta')}>Apply for beta <span aria-hidden="true">↗</span></button><button className="ct-secondary" onClick={learn}>Learn more <span aria-hidden="true">↗</span></button></div>
    <p className="ct-muted">No seat required.</p>
    <article className="ct-quote"><h2>Automatic quote-to-contract</h2><p>Contract records are automatically created when a quote is accepted, no manual work required.</p><div className="ct-links"><button onClick={()=>open('trial')}>Start trial ↗</button><button onClick={()=>open('quote')}>Learn more ↗</button></div><p className="ct-muted">Requires Revenue Hub Professional or Enterprise seat. No commitment or credit card required for trial.</p></article>
   </div>
   <div className="ct-visual" aria-hidden="true">{/* Reserved for contract performance illustration. */}</div>
  </section>
  <section className="ct-features" id="contracts-features" aria-label="Contract benefits">{features.map(([icon,title,description])=><article key={title}><span className="ct-icon"><ContractIcon type={icon}/></span><h2>{title}</h2><p>{description}</p></article>)}</section>
  {modal && <div className="ct-overlay" onClick={()=>setModal(null)}><section role="dialog" aria-modal="true" aria-labelledby="ct-modal-title" className="ct-dialog" onClick={e=>e.stopPropagation()}><button className="ct-close" aria-label="Close dialog" onClick={()=>setModal(null)}>×</button><h2 id="ct-modal-title">{modal==='beta'?'Apply for contracts beta':modal==='trial'?'Start Revenue Hub trial':'Automatic quote-to-contract'}</h2>{modal==='quote'?<><p>When a quote is accepted, a contract record can capture products, pricing, term dates and contract value, linked to the associated CRM records.</p><button className="ct-primary" onClick={()=>open('trial')}>Start trial</button></>:submitted?<><p role="status">Demo request completed. No application was sent and no trial was activated.</p><button className="ct-secondary" onClick={()=>setModal(null)}>Done</button></>:<form onSubmit={e=>{e.preventDefault();setSubmitted(true);}}><p>This is a local preview. No information will be sent to an external service.</p><label>Work email<input type="email" required placeholder="you@company.com" autoFocus/></label><label>Company name<input required placeholder="Company name"/></label><button className="ct-primary" type="submit">{modal==='beta'?'Preview application':'Preview trial request'}</button></form>}</section></div>}
 </div>;
}
