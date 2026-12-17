import React,{useEffect,useState} from 'react';
import './CalendarPreferences.css';
import NotificationPreferences from './NotificationPreferences';
import AccountDefaults from './AccountDefaults';
import AccountBilling from './AccountBilling';
import AuditLog from './AuditLog';
import UsersTeams from './UsersTeams';
import ProductUpdates from './ProductUpdates';
import MarketplaceDownloads from './MarketplaceDownloads';
import ConnectedApps from './ConnectedApps';
const groups=[['Your Preferences','General','Notifications'],['Account Management','Account Defaults','Account & Billing','Audit Log','Users & Teams','Product Updates','Integrations','Marketplace Downloads','Tracking Code','Privacy & Consent','Security','AI','Payments Account'],['Data Management','Properties','Objects','Translations','Data Enrichment','Markets','Topics','Import & Export'],['Tools','Notetaker','Meetings','Calling & SMS','Sales Workspace','Inbox','Customer Success','Marketing','Content','Revenue']];
const children={'Integrations':['Connected Apps','Service Keys','Private Apps','Legacy Apps','Email Service Provider'],'Calling & SMS':['Call Setup','SMS Setup','Blocked Numbers List','Interactive Voice Response','Allow & Deny List','Calling','SMS'],'Inbox':['Inboxes'],'Marketing':['Ads','Email','Forms'],'Content':['Domains & URLs','Navigation menus','Themes & Modules','Blog','Pages','Website Pages'],'Revenue':['Deals','Quotes']};
const tabs=['Profile','Email','Calling','Calendar','Tasks','Security','Automation'];
function GeneralPreferences(){
 const [tab,setTab]=useState('Profile'),[moreOpen,setMoreOpen]=useState(false),[saved,setSaved]=useState(false);
 const [profile,setProfile]=useState(()=>{try{return JSON.parse(localStorage.getItem('alchemize-user-preferences-profile'))||{firstName:'',lastName:'',language:'English',region:'United States',phone:'',landingPage:'Dashboard',workStart:'09:00',workEnd:'17:00'}}catch{return {firstName:'',lastName:'',language:'English',region:'United States',phone:'',landingPage:'Dashboard',workStart:'09:00',workEnd:'17:00'}}});
 const [emailPrefs,setEmailPrefs]=useState({product:true,education:false,newsletter:false});
 const options=['Calling','Calendar','Tasks','Security','Automation'];
 const update=(key,value)=>{setProfile(current=>({...current,[key]:value}));setSaved(false)};
 const save=()=>{localStorage.setItem('alchemize-user-preferences-profile',JSON.stringify(profile));setSaved(true)};
 return <main className="acp-main acp-profile-main">
  <h1>General</h1>
  <div className="acp-profile-tabs" role="tablist" aria-label="General preferences">
   <button role="tab" aria-selected={tab==='Profile'} className={tab==='Profile'?'active':''} onClick={()=>{setTab('Profile');setMoreOpen(false)}}>Profile</button>
   <button role="tab" aria-selected={tab==='Email'} className={tab==='Email'?'active':''} onClick={()=>{setTab('Email');setMoreOpen(false)}}>Email</button>
   <div className="acp-more-tab-wrap">
    <button type="button" aria-haspopup="menu" aria-expanded={moreOpen} className={options.includes(tab)||moreOpen?'active':''} onClick={()=>setMoreOpen(value=>!value)}>More <span className={moreOpen?'acp-dropdown-chevron is-open':'acp-dropdown-chevron'} aria-hidden="true"/></button>
    {moreOpen&&<div className="acp-more-menu" role="menu">{options.map(option=><button key={option} role="menuitem" onClick={()=>{setTab(option);setMoreOpen(false)}}>{option}</button>)}</div>}
   </div>
  </div>
  {tab==='Profile'?<>
   <p className="acp-profile-note">These preferences only apply to you.</p>
   <section className="acp-profile-section"><h2>Global</h2><p>This applies across any Alchemize accounts you have.</p>
    <div className="acp-profile-avatar-row"><div><label>Profile image</label><span className="acp-profile-avatar">{(profile.firstName||'A').charAt(0).toUpperCase()}</span></div><p>Use your profile to help teammates recognize you.</p></div>
    <div className="acp-profile-fields">
     <label>First name<input value={profile.firstName} onChange={event=>update('firstName',event.target.value)} autoComplete="given-name"/></label>
     <label>Last name<input value={profile.lastName} onChange={event=>update('lastName',event.target.value)} autoComplete="family-name"/></label>
     <label>Language<select value={profile.language} onChange={event=>update('language',event.target.value)}><option>English</option><option>Hindi</option><option>Spanish</option><option>French</option></select></label>
     <label>Date, time, and number format<select value={profile.region} onChange={event=>update('region',event.target.value)}><option>United States</option><option>India</option><option>United Kingdom</option><option>Canada</option></select></label>
     <label className="acp-profile-phone">Phone number<div><select aria-label="Country code"><option>IN +91</option><option>US +1</option><option>UK +44</option></select><input type="tel" value={profile.phone} onChange={event=>update('phone',event.target.value)} placeholder="Add a phone number" autoComplete="tel"/></div></label>
    </div>
   </section>
   <section className="acp-profile-section acp-defaults-section"><h2>Defaults</h2><p>This only applies to this Alchemize account.</p>
    <div className="acp-profile-fields">
     <label>Default landing page<select value={profile.landingPage} onChange={event=>update('landingPage',event.target.value)}><option>Dashboard</option><option>Contacts</option><option>Reports</option></select></label>
     <fieldset><legend>General working hours</legend><div className="acp-hours-fields"><label>Start<input type="time" value={profile.workStart} onChange={event=>update('workStart',event.target.value)}/></label><label>End<input type="time" value={profile.workEnd} onChange={event=>update('workEnd',event.target.value)}/></label></div></fieldset>
    </div>
   </section>
   <div className="acp-profile-save-row">{saved&&<span role="status">Preferences saved on this device.</span>}<button className="acp-primary" onClick={save}>Save changes</button></div>
  </>:tab==='Email'?<>
   <p className="acp-profile-note">Choose the product updates and learning emails you want to receive.</p>
   <section className="acp-profile-section acp-email-section"><h2>Email preferences</h2>{[['product','Product and feature updates','News about improvements to your workspace tools.'],['education','Tips and learning resources','Guides to help you get more from your account.'],['newsletter','Alchemize newsletter','Occasional product news and company updates.']].map(([key,title,description])=><label className="acp-email-option" key={key}><span><b>{title}</b><small>{description}</small></span><input type="checkbox" checked={emailPrefs[key]} onChange={event=>setEmailPrefs(current=>({...current,[key]:event.target.checked}))}/></label>)}</section>
  </>:<>
   <p className="acp-profile-note">Personal settings for {tab.toLowerCase()} preferences.</p>
   <section className="acp-profile-section"><h2>{tab}</h2><p>Manage your personal {tab.toLowerCase()} preferences for this workspace.</p><p className="acp-preferences-hint">Your selection is saved locally in this preview.</p></section>
  </>}
 </main>
}
export default function CalendarPreferences({onOpenMarketplaceApps,onBack,onReports,downloadCategory,onDownloadCategory,onSettingChange,initialItem='General'}){
 const [defaultTab,setDefaultTab]=useState('General');
 const [search,S]=useState(''),[alert,A]=useState(true),[modal,M]=useState(false),[provider,P]=useState(''),[tab,T]=useState('Calendar'),[item,setItem]=useState(initialItem),[expanded,E]=useState(()=>initialItem==='Marketplace Downloads'?{Integrations:true,'Calling & SMS':true,Marketing:true,Content:true}:{});
 const I = next => {setItem(next); onSettingChange?.(next)};
 useEffect(()=>{setItem(initialItem)},[initialItem]);
 if(item==='Connected Apps') return <ConnectedApps onOpenMarketplaceApps={onOpenMarketplaceApps} onBack={()=>I('General')}/>;
 const downloads = item === 'Marketplace Downloads';
 useEffect(() => {
   if (item === 'Marketplace Downloads') {
     document.querySelector('.acp-downloads .acp-sidebar button.selected')?.scrollIntoView({block:'nearest'});
   }
 }, [item]);
 if(item==='Product Updates') return <ProductUpdates onBack={()=>I('General')} onNotifications={()=>{setDefaultTab('Feature Releases');I('Account Defaults')}}/>;
 if(item==='Account & Billing') return <AccountBilling onBack={()=>I('Account Defaults')}/>;
 return <div className={downloads ? "acp acp-downloads" : "acp"}><aside className="acp-sidebar"><div className="acp-side-top"><button onClick={downloads && onReports ? onReports : onBack}>‹ &nbsp; <b>{downloads && onReports ? 'Back to Reports' : 'Dashboard'}</b></button><input aria-label="Search Settings" placeholder="Search Settings" value={search} onChange={e=>S(e.target.value)}/></div><nav>{groups.map(([title,...items])=>{const shown=items.filter(x=>[x,...(children[x]||[])].some(y=>y.toLowerCase().includes(search.toLowerCase())));return shown.length>0&&<section key={title}><h3>{title}</h3>{shown.map(x=><React.Fragment key={x}><button className={item===x?'selected':''} aria-expanded={children[x]?!!expanded[x]:undefined} onClick={()=>children[x]?E(v=>({...v,[x]:!v[x]})):(setDefaultTab('General'),I(x),T('Calendar'))}>{x}{['Account & Billing','Product Updates'].includes(x)&&<span>↗</span>}{children[x]&&<span className={expanded[x]?'acp-dropdown-chevron is-open':'acp-dropdown-chevron'} aria-hidden="true"/>}{['Markets','Topics'].includes(x)&&<span className="acp-beta">Beta</span>}</button>{children[x]&&(expanded[x]||search)&&children[x].map(y=><button key={y} className={'acp-sub '+(item===y?'selected':'')} onClick={()=>I(y)}>{y}</button>)}</React.Fragment>)}</section>})}</nav></aside>{downloads?<MarketplaceDownloads category={downloadCategory} onCategoryChange={onDownloadCategory}/>:item==='General'?<GeneralPreferences/>:item==='Notifications'?<NotificationPreferences/>:item==='Account Defaults'?<AccountDefaults initialTab={defaultTab} onBilling={()=>I('Account & Billing')}/>:item==='Audit Log'?<AuditLog/>:item==='Users & Teams'?<UsersTeams/>:<main className="acp-main"><h1>{item}</h1>{item==='General'?<><div className="acp-tabs" role="tablist">{tabs.map(x=><button role="tab" aria-selected={tab===x} key={x} className={tab===x?'active':''} onClick={()=>T(x)}>{x}</button>)}</div><p className="acp-note">These preferences only apply to you.</p>{tab==='Calendar'?<>{alert&&<div className="acp-alert"><strong>Your calendar is disconnected.</strong><span>Connect it to access all the features in the meetings tool.</span><button aria-label="Dismiss" onClick={()=>A(false)}>×</button></div>}<h2>Calendar</h2><p>Connect your calendar to use Alchemize Meetings and calendar sync.</p><div className="acp-benefits"><ul><li>Send meetings directly from Alchemize</li><li>Log outgoing meetings automatically</li><li>Sync your calendar so contacts can schedule time with you<small>Requires Calendar Sync</small></li><li>See your Alchemize tasks in your calendar<small>Requires an additional step with task sync. Only available on Sales Starter and up plans.</small></li> </ul></div><button className="acp-primary" onClick={()=>{P('');M(true)}}>Connect your calendar</button></>:<p className="acp-unavailable">{tab} preferences are not configured in this preview. <button onClick={()=>T('Calendar')}>Return to Calendar</button></p>}</>:<p className="acp-unavailable">{item} settings are not configured in this preview. <button onClick={()=>I('General')}>Return to General</button></p>}</main>}{modal&&<div className="acp-overlay" onClick={()=>M(false)}><section role="dialog" aria-modal="true" aria-label="Connect your calendar" onClick={e=>e.stopPropagation()}><button className="acp-close" onClick={()=>M(false)} aria-label="Close">×</button><h2>Connect your calendar</h2><p>Choose your calendar provider.</p>{['Google Calendar','Microsoft Outlook'].map(x=><button className="acp-provider" key={x} onClick={()=>P(x)}>{x}</button>)}{provider&&<p role="status">{provider} selected. Secure calendar authorization requires a backend. Your calendar is still disconnected.</p>}</section></div>}</div>;
}
