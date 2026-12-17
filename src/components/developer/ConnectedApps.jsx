import { FiCheckSquare } from "react-icons/fi";
import { FaMicrosoft, FaSlack } from 'react-icons/fa6';
import { SiGoogledrive, SiGooglesheets, SiZoom, SiWhatsapp } from 'react-icons/si';
import { VscOpenai } from 'react-icons/vsc';
import {useState,useRef,useEffect} from 'react';
import './ConnectedApps.css';
import ConnectedMarketplace from './ConnectedMarketplace';
const apps=[['Microsoft Teams','66K','Meetings, conversations and collaboration.'],['OpenAI workflow action','2K','Use your own LLM account with AI-powered workflow actions.'],['Google Drive','22K','Link drives, folders and files to CRM records.'],['Zoom','90K','Use Zoom with meetings, workflows and contact records.'],['Microsoft SharePoint & OneDrive','600+','Link files and folders to CRM records.'],['Slack','79K','Manage CRM records and collaborate with your team.'],['Google Sheets Workflows','34K','Create or update rows using workflows.'],['Zoom Phone','5K','Enhance calling workflows.','Zoom Video Communications'],['Docusign','13K','Create, send and track agreements.'],['Google Chat','6K','Get notifications and collaborate on tickets.'],['Google Doc & Word to PDF + eSign','3K','Generate and sign documents.','Portant'],['QuickBooks Online','15K','Sync accounting records.'],['WhatsApp Integration','900+','Automate sales, marketing and support.','Treble.ai'],['Gemini workflow action','900+','Use your own LLM account in workflow actions.'],['Microsoft Dynamics 365','3K','Sync contacts and companies.'],['WhatsApp Integration by TimelinesAI','3K','Manage chats, calls and attachments.','TimelinesAI'],['Trello','4K','Create Trello cards with workflows.','Trello'],['Asana','9K','Create task follow-ups with workflows.'],['Aircall: AI-powered calling and SMS','16K','Customer communications and automation.','Aircall'],['RingEX by RingCentral','8K','Streamline communication workflows.','RingCentral']];
const icons = {
  "Microsoft Teams": FaMicrosoft,
  "Microsoft SharePoint & OneDrive": FaMicrosoft,
  "OpenAI workflow action": VscOpenai,
  "Google Drive": SiGoogledrive,
  "Google Sheets Workflows": SiGooglesheets,
  "WhatsApp Integration": SiWhatsapp,
  Zoom: SiZoom,
  "Zoom Phone": SiZoom,
  Slack: FaSlack,
};

function ConnectionIcon({name}) {
  const Icon = icons[name];
  return <div className="ca-logo ca-connection-icon" aria-hidden="true">
    {Icon ? <Icon /> : name[0]}
  </div>;
}

const tabs=['Connections home','Connections insights','Approved apps'];

const recordEmpty = "No record insights data available yet. Data collection began December 1st, 2025 and will appear here as your apps sync records.";
const sections=['App Activity Insights','Record Insights','Automation Insights','API Call Usage'];
const metricSets=[['Portal Apps Installed','Portal Apps Uninstalled','User Apps Installed','User Apps Uninstalled'],['Total record events','Peak activity date','Most active connection','Activity change'],['Total automation events','Active apps','Workflow actions','Activity change'],['Total API calls','Successful calls','Failed calls','API usage']];
function Dates({short=false}) {
  const today = new Date();
  const end = today.toISOString().slice(0,10);
  const start = new Date(today.getTime() - (short ? 6 : 29)*86400000).toISOString().slice(0,10);
  const [from,setFrom] = useState(start);
  const [to,setTo] = useState(end);
  return <div className="ca-dates">
    <label>Start date<input type="date" value={from} max={to || end}
      onChange={e => {if(e.target.validity.valid) setFrom(e.target.value)}} /></label>
    <span>to</span>
    <label>End date<input type="date" value={to} min={from} max={end}
      onChange={e => {if(e.target.validity.valid) setTo(e.target.value)}} /></label>
  </div>;
}

function Empty({text}) {
  return <div className="ca-empty">
    <img src="/images/empty-state-charts.svg" width="147" height="134" alt="" />
    <span>{text}</span>
  </div>;
}
function Report({title,description,text,dates=true,short=false,compact=false,children}){return <section className="ca-panel"><h3>{title}</h3><p>{description}</p>{dates&&<Dates short={short}/>}{children}{compact?<p>{text}</p>:<Empty text={text}/>}</section>}
function ApprovedApps({ approved, setApproved }) {
  const dialog = useRef(null);
  const [search, setSearch] = useState("");
  const [chosen, setChosen] = useState([]);
  const available = apps.filter(([name]) => !approved.includes(name));
  const matches = available.filter(([name]) => name.toLowerCase().includes(search.trim().toLowerCase()));
  const approveButton = (
    <button className="ca-primary" disabled={!available.length} onClick={() => {
      setSearch("");
      setChosen([]);
      dialog.current.showModal();
    }}>Approve apps</button>
  );

  return <>
    <div className="ca-headline">
      <h2 aria-live="polite">Approved apps ({approved.length})</h2>
      {approved.length > 0 && approveButton}
    </div>
    <p>These apps have been reviewed and approved by admins. Install permissions control who can install each app.</p>
    <section className="ca-panel ca-approved-panel">
      <div className="ca-approved-scroll">
        <table aria-label="Approved apps">
          <thead><tr>
            {approved.length > 0 && <><th scope="col">Name</th><th scope="col">Install permissions</th></>}
            <th scope="col">Actions</th>
          </tr></thead>
          <tbody>
            {approved.length === 0 ? <tr><td>
              <div className="ca-approval-empty">
                <FiCheckSquare aria-hidden="true" />
                <h3>No apps yet</h3>
                <p>Add apps here to let your team install without requesting permission.</p>
                {approveButton}
              </div>
            </td></tr> : approved.map(name => <tr key={name}>
              <td>{name}</td><td>Local approval only</td>
              <td><button aria-label={'Remove approval for ' + name}
                onClick={() => setApproved(list => list.filter(item => item !== name))}>Remove approval</button></td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </section>
    <dialog className="ca-approval-dialog" ref={dialog} aria-labelledby="approval-title">
      <form onSubmit={event => {
        event.preventDefault();
        if (!chosen.length) return;
        setApproved(list => [...new Set([...list, ...chosen])]);
        dialog.current.close();
      }}>
        <h2 id="approval-title">Approve apps</h2>
        <p>Approvals are saved in this browser only. Team permissions stay unchanged.</p>
        <input type="search" placeholder="Search apps" aria-label="Search apps to approve"
          value={search} onChange={event => setSearch(event.target.value)} />
        <div className="ca-approval-list">
          {matches.map(([name]) => <label key={name}>
            <input type="checkbox" checked={chosen.includes(name)}
              onChange={() => setChosen(list => list.includes(name) ? list.filter(item => item !== name) : [...list, name])} />
            <ConnectionIcon name={name} />{name}
          </label>)}
          {!matches.length && <p>No matching apps found.</p>}
        </div>
        <footer>
          <button type="button" onClick={() => dialog.current.close()}>Cancel</button>
          <button className="ca-primary" disabled={!chosen.length}>Approve selected ({chosen.length})</button>
        </footer>
      </form>
    </dialog>
  </>;
}

export default function ConnectedApps({onOpenMarketplaceApps,onBack,initialMarketplace=false}){const [tab,T]=useState(tabs[0]),[section,S]=useState(0),[modal,M]=useState(''),[query,Q]=useState(''),[selected,D]=useState(null),[status,U]=useState(''),[market,Market]=useState(initialMarketplace),[usage,Usage]=useState('All apps'),[refresh,Refresh]=useState(''),[approved,A]=useState(()=>{try{return JSON.parse(localStorage.getItem('alchemize-demo-approved-apps'))||[]}catch{return []}});const rail=useRef(null);useEffect(()=>{localStorage.setItem('alchemize-demo-approved-apps',JSON.stringify(approved))},[approved]);useEffect(()=>{const f=e=>{if(e.key==='Escape'){D(null);M('')}};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[]);const open=(kind)=>{Q('');D(null);U('');if(kind==='Marketplace'){M('');Market(true)}else M(kind)};const card=(app)=><button key={app[0]} className="ca-app" onClick={()=>{D(app);U('')}}><ConnectionIcon name={app[0]}/><h3>{app[0]}</h3><p>By {app[3]||'Alchemize'} &nbsp; {app[1]} installs</p><div>{app[2]}</div><span className="ca-tag">App</span></button>;
if(market)return <ConnectedMarketplace onBack={()=>initialMarketplace?onBack?.():Market(false)} onSelect={app=>{Market(false);D(app)}}/>;
return <div className="ca-root ca-connections"><header className="ca-header">
  <div className="ca-headline">
    <h2>Connected Apps</h2>
    <div>
      {onBack && <button onClick={onBack}>Back to Settings</button>}
      <button type="button" className="ca-connect-link" onClick={onOpenMarketplaceApps ?? (() => open('Marketplace'))}>Add more connections</button>
    </div>
  </div>
  <div className="ca-connection-nav">
    <nav aria-label="Connections">
      {tabs.map(label => (
        <button type="button" key={label} className={tab === label ? "active" : ""}
          aria-pressed={tab === label} onClick={() => T(label)}>{label}</button>


      ))}
    </nav>

  </div>
</header>
{tab===tabs[0]?<main className="ca-home">
  <section className="ca-hero">
    <div>
      <h2>Connect your first app</h2>
      <p>Visit the App Marketplace to connect Alchemize Technologies with the tools that power your business.</p>
      <button type="button" className="ca-connect-link ca-primary" onClick={() => open('Marketplace')}>Connect your first app</button>
    </div>
    <img className="ca-hero-art" src="/images/connected-integrations.svg" alt="" />
  </section>
  <div className="ca-headline"><h2>Recommendations</h2><div><button onClick={()=>open('Recommendations')}>See more</button></div></div><div className="ca-carousel"><button className="ca-arrow left" aria-label="Previous apps" onClick={()=>rail.current.scrollBy({left:-320,behavior:'smooth'})}>‹</button><div className="ca-rail" ref={rail}>{apps.map(card)}</div><button className="ca-arrow right" aria-label="Next apps" onClick={()=>rail.current.scrollBy({left:320,behavior:'smooth'})}>›</button></div></main>:tab===tabs[1]?<main className="ca-insights">
  <aside>
    <h3>Insights</h3>
    <nav aria-label="Insight reports">
      {sections.map((name,index) => (
        <button type="button" key={name} aria-pressed={section === index}
          onClick={() => S(index)}>{name}</button>

      ))}
    </nav>
  </aside>
  <div className="ca-reports" key={section}><h2>{sections[section]}</h2><p>{['See how your connected apps are being used and adopted across your organization over time.','See how your connected apps interact with your CRM records over time.','See how your connected apps power workflow automation and discover new opportunities.','Monitor API calls across connected apps.'][section]}</p>{section<2&&<div className="ca-metrics">{metricSets[section].map((x,i)=><div className="ca-panel" key={x}><strong>{section===1&&[1,2].includes(i)?'--':i===3&&section>0?'0%':'0'}</strong><h3>{x}</h3><p>{section === 1 && i === 3 ? 'From past 30 days' : 'Past 30 days'}</p></div>)}</div>}{section===0?<><Report title="App log" description="This activity log is currently limited to app installations, removals and data sync setting changes. It does not display all API calls or data operations performed by apps." dates={false} text="There aren’t any app events."><div className="ca-filters">Filter by: <select aria-label="Activity"><option>All activities</option><option>Installation</option><option>Removal</option><option>Data sync</option></select><select aria-label="User"><option>All users</option></select><select aria-label="App"><option>All apps</option>{apps.map(a=><option key={a[0]}>{a[0]}</option>)}</select></div></Report><Report title="User App Adoption Rate" description="% of portal users who installed each user-level app (last 30 days)" text="No user app adoption data available for this period."/><Report title="Top App Users" description="Users with the most app installs (last 30 days)" text="No top user data available for this period."/></>:section===1?<><Report title="Record Insights" description="View daily record event counts broken down by app. Counts are updated daily and shown in UTC time." dates={false} text={recordEmpty}/><Report title="Record Event Trends" description="Activity trends across your connected apps compared to the prior period" short compact text="No event trend data available for the selected period"/><div className="ca-pair"><Report title="Record Event Distribution" description="Record events by apps over the selected period" text={recordEmpty}/><Report title="Top 5 Apps by Action" description="Top five apps by action count over the selected period" text={recordEmpty}/></div></>:section===2?<section className="ca-panel ca-automation"><h2>No automation data available</h2><p>Connect apps with workflow actions to see automation insights.</p><button type="button" className="ca-connect-link ca-primary" onClick={() => open('Marketplace')}>Browse app marketplace</button></section>:<><section className="ca-panel"><div className="ca-headline"><h3>Current usage</h3><button type="button" onClick={()=>open('API usage information')}>Learn more</button></div><p>Monitor today’s API calls across all private apps and service keys, against your daily limit.</p><div className="ca-headline"><span>0 / 250,000 calls</span><b>0%</b></div><progress className="ca-progress" aria-label="Daily API calls" value={0} max={250000}>0%</progress><p>API call counts reset at midnight</p><small>Illustrative demo limit, not live account usage.</small></section><section className="ca-panel"><div className="ca-headline"><h3>Historical usage</h3><button onClick={()=>Refresh(new Date().toLocaleTimeString())}>Refresh</button></div><div className="ca-switch">{['All apps','Private apps'].map(x=><button key={x} className={usage===x?'active':''} aria-pressed={usage===x} onClick={()=>Usage(x)}>{x}</button>)}</div><p>View your API call volume for {usage === 'All apps' ? 'all connected apps' : 'private apps'}.</p><Dates short/><Empty text="No historical usage data available for the selected period."/>{refresh&&<small role="status">Demo view refreshed at {refresh}</small>}</section></>}</div></main>:<main className="ca-home"><ApprovedApps approved={approved} setApproved={A}/><div className="ca-headline"><h2>Apps in your tech stack</h2><button onClick={()=>open('Recommendations')}>See more</button></div><div className="ca-carousel"><button className="ca-arrow left" aria-label="Previous apps" onClick={()=>rail.current.scrollBy({left:-320,behavior:'smooth'})}>‹</button><div className="ca-rail" ref={rail}>{[3,5,0,6,2,18,11].map(i=>card(apps[i]))}</div><button className="ca-arrow right" aria-label="Next apps" onClick={()=>rail.current.scrollBy({left:320,behavior:'smooth'})}>›</button></div></main>}
{(modal||selected)&&<div className="ca-overlay" onClick={()=>{M('');D(null)}}><section className="ca-dialog" role="dialog" aria-modal="true" aria-label={selected?selected[0]:modal} onClick={e=>e.stopPropagation()}><header><h2>{selected?selected[0]:modal}</h2><button aria-label="Close" onClick={()=>selected?D(null):M('')}>×</button></header><div className="ca-dialog-body">{modal==='API usage information'?<p>Alchemize Technologies shows a sample daily limit of 250,000 API calls. This preview does not track live usage or enforce account limits.</p>:selected?<div className="ca-panel"><h3>{selected[0]}</h3><p>{selected[2]}</p><p>Live authorization requires a secure backend and provider credentials. No external account is connected.</p><button className="ca-primary" onClick={()=>U('Connection unavailable in this frontend demo.')}>Connect app</button> <button onClick={()=>{A(v=>v.includes(selected[0])?v:v.concat(selected[0]));U('App approved locally for this demo.')}}>Approve app (demo)</button>{status&&<p role="status">{status}</p>}</div>:<><div className="ca-search"><input placeholder="Search" aria-label="Search apps" value={query} onChange={e=>Q(e.target.value)}/><span>{apps.filter(a=>a.join(' ').toLowerCase().includes(query.toLowerCase())).length} results</span></div><div className="ca-grid">{apps.filter(a=>a.join(' ').toLowerCase().includes(query.toLowerCase())).map(card)}</div><div className="ca-panel ca-explore"><h2>Explore the Marketplace</h2><p>Can’t find what you’re looking for? Browse all available products.</p><button className="ca-primary" onClick={()=>open('Marketplace')}>Go to Marketplace</button></div></>}</div></section></div>}</div>}
