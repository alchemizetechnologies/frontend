import React, { useState, useRef, useEffect } from 'react';
import './Workflows.css';
const features = [
 ['One canvas to automate across every agent, app, and data source', 'Automation just became more flexible, more connected, and more agentic. Map out your processes on a drag-and-drop canvas. Connect your agents to the triggers, tools, and data that run your business.'],
 ['Works with the apps your team already uses', 'Your stack is already generating signals that should be driving action: a new spreadsheet row added, a ticket submitted, a contract received. Create workflows automating tasks across the tools your team uses every day with our library of external app triggers and actions.'],
 ['Nothing falls through the cracks.', 'Every approval waiting on your team, every issue flagged for review — all in one place so you can act fast and keep your automations running.']
];
const yes = true;
const only = name => [name, '', yes];
const buildRows = [
 ['alchemizetechnologies mobile app',yes,yes],
 ['1-to-1 email','Includes alchemizetechnologies branding','alchemizetechnologies branding removed'],
 ['Canned snippets','Up to 3 snippets','Up to 5,000 snippets'],
 ['Email templates','Up to 3 email templates per account.','Up to 10,000 email templates per account.'],
 ...['1:1 video messaging','Sales email frequency controls','Agent Hub'].map(only),
 ['Agent Builder','','Build and deploy custom agents with advanced automation and event-based triggers.'],
 ...['Data Agent','Prospecting agent','Customer agent'].map(only),
 ['Live chat','Includes alchemizetechnologies branding','Remove alchemizetechnologies branding'],
 ['Conversational bots','Limited features','Additional features'],
 ['Facebook Messenger integration','Send and receive simple messages and quick replies','Includes advanced Messenger bot branching and advanced reporting'],
 ['Calling','','3,000 minutes'],
 ['alchemizetechnologies-provided phone numbers','','Up to 3 phone numbers. Not supported in all countries.'],
 ['Call transcription and coaching','','750 hours of transcription per account per month.'],
 ...['Coaching Playlists','Interactive Voice Response'].map(only),
 ['Sales automation','','Up to 300 fully customizable workflows.'],
 ...['ABM tools and automation','LinkedIn Sales Navigator and CRM Sync integrations'].map(only),
 ['Lead scoring','','Up to 5 scores.'],
 ['Sequences','','5,000 sequences per account, and up to 500 email sends/user/day. LinkedIn actions require a Sales Navigator subscription.'],
 only('Inbound Agent (Beta)')
];
const closeRows = [
 ['Pipelines','','Up to 100 total pipelines per account across object types.'],
 ...['Deal Summaries','Deal Progression (Beta)','Deal Plans (Beta)'].map(only),
 ['Meeting scheduling','Maximum of 1 personal meetings link\nIncludes alchemizetechnologies branding','1,000 personal & team meetings links\nRemove alchemizetechnologies branding'],
 ['Reporting dashboard','10 dashboards, 50 reports per dashboard','75 dashboards, 50 reports per dashboard'],
 only('Sales analytics'),
 ['Custom reporting','','Up to 100 custom reports and 10 million events per custom reporting query'],
 ['Goals','','Template goals'],only('Custom Signals (Beta)'),
 ['Forecasting','','Default and custom forecasting and reporting'],
 ...['Notetaker','Meeting prep and recap','Conversation intelligence'].map(only),
 ['Playbooks','','Create up to 5 playbooks, and capture notes in playbooks'],
 ['alchemizetechnologies Work (Beta)','','Full automation']
];
const major = new Set(['alchemizetechnologies mobile app','1-to-1 email','Agent Hub','Live chat','Calling','Sales automation','ABM tools and automation','LinkedIn Sales Navigator and CRM Sync integrations','Lead scoring','Sequences','Inbound Agent (Beta)','Pipelines','Meeting scheduling','Reporting dashboard','Goals','Custom Signals (Beta)','Forecasting','Notetaker','Playbooks','alchemizetechnologies Work (Beta)']);
export default function Workflows({onTalkToSales,onStartTrial}) {
 const [sticky,setSticky]=useState(false),[modal,setModal]=useState(''),[chat,setChat]=useState(false),[hint,setHint]=useState(true),[message,setMessage]=useState(''),[messages,setMessages]=useState([]),[submitted,setSubmitted]=useState(false);
 const root=useRef(null);
 useEffect(()=>{const el=root.current; if(!el)return; const update=()=>setSticky(el.scrollTop>650);el.addEventListener("scroll",update);return()=>el.removeEventListener("scroll",update);},[]);
 function action(kind){const cb=kind==='Talk to Sales'?onTalkToSales:onStartTrial;if(cb)cb();else{setSubmitted(false);setModal(kind);}}
 const buttons=()=> <><button className="wfu-primary" onClick={()=>action('Talk to Sales')}>Talk to Sales</button><button className="wfu-secondary" onClick={()=>action('Start 14-day trial')}>Start 14-day trial</button></>;
 const cell=v=>v===true?<span className="wfu-check" aria-label="Included">✓</span>:v;
 const table=(title,rows,first=false)=><section className="wfu-table-section"><div className="wfu-table-head"><h2>{title}</h2>{first&&<><div><b>Free Sales tools</b><span className="wfu-current">Your current plan</span></div><div><b>Sales Hub Professional</b><button className="wfu-primary" onClick={()=>action('Talk to Sales')}>Talk to Sales</button></div></>}</div><table><colgroup><col style={{width:'35%'}}/><col style={{width:'32.5%'}}/><col style={{width:'32.5%'}}/></colgroup><tbody>{rows.map(([name,free,pro])=><tr key={name}><th scope="row" className={major.has(name)?"wfu-major":"wfu-sub"}>{!["Agent Hub","Agent Builder","Inbound Agent (Beta)","Customer experience score (Beta)","Handoff briefing"].includes(name)&&<span className="wfu-row-icon" aria-hidden="true">▤ </span>}{name}</th><td>{cell(free)}</td><td>{cell(pro)}</td></tr>)}</tbody></table></section>;
 function send(e){e.preventDefault();if(!message.trim())return;setMessages(m=>[...m,{text:message,user:true},{text:'This is a local preview. Workflows help you automate email campaigns and connect your CRM processes. For account-specific questions, use Talk to Sales.',user:false}]);setMessage('');}
 return <div className="wfu-page" ref={root} onScroll={e=>setSticky(e.currentTarget.scrollTop>650)}>
 {sticky&&<div className="wfu-sticky"><span className="wfu-question"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 3h15v12H8l-5 4zM18 7h3v14l-5-4h-5"/><path d="M8 7a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2M10.5 13h.01"/></svg></span><div className="wfu-sticky-copy"><strong>Have questions?</strong><p>Our product expert can answer questions and tailor a solution for you.</p></div><div className="wfu-actions">{buttons()}</div></div>}
 <main className="wfu-main"><section className="wfu-hero"><div><h1>Run powerful automated email campaigns</h1><p>Use advanced automation to run your email campaigns, moving prospects down the funnel and generating more qualified leads.</p><p>Unlock this and more with Sales Hub Professional.</p><div className="wfu-hero-buttons">{buttons()}<small>No commitment or credit card required.</small></div></div><div className="wfu-image-space" aria-hidden="true"/></section>
 <h2 className="wfu-intro">Setting up powerful, integrated workflows has never been easier</h2>
 {features.map(([title,desc],i)=><section key={title} className={'wfu-feature '+(i%2?'wfu-reverse':'')}><div className="wfu-image-space" aria-hidden="true"/><div><h3>{title}</h3>{desc.split("\n\n").map((part,j)=><p key={j}>{part}</p>)}</div></section>)}
 {table('Build Pipeline',buildRows,true)}{table('Close Deals',closeRows)}
 <p className="wfu-catalog">View the <button className="wfu-link" onClick={()=>{setSubmitted(false);setModal('Product & Services Catalog');}}>Product &amp; Services Catalog ↗</button> for full technical limits and definitions</p></main>
 {hint&&!chat&&<div className="wfu-hint"><button aria-label="Dismiss message" onClick={()=>setHint(false)}>×</button><p>Hi, have questions about alchemizetechnologies features? I’m here to help! 😊</p></div>}
 {chat&&<section className="wfu-chat"><header>Sales Assistant <button aria-label="Close chat" onClick={()=>setChat(false)}>×</button></header><div className="wfu-chat-body"><p>Hi! How can I help you with Workflows?</p>{messages.map((m,i)=><p key={i} className={m.user?'wfu-user-message':''}>{m.text}</p>)}</div><form onSubmit={send}><input aria-label="Message" placeholder="Type a message" value={message} onChange={e=>setMessage(e.target.value)}/><button className="wfu-primary">Send</button></form></section>}
 <button className="wfu-chat-toggle" aria-label="Toggle sales assistant" onClick={()=>{setChat(!chat);setHint(false);}}> {chat?'×':<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 4h14a2 2 0 0 1 2 2v10H9l-5 4V4Z"/><path d="M8 1h12a3 3 0 0 1 3 3v9"/></svg>}</button>
 {modal&&<div className="wfu-overlay" onClick={()=>setModal('')}><section className="wfu-modal" role="dialog" aria-modal="true" aria-label={modal} onClick={e=>e.stopPropagation()}><header><h2>{modal}</h2><button aria-label="Close" onClick={()=>setModal('')}>×</button></header>{modal==='Product & Services Catalog'?<p>The comparison tables above show the available reference features. Full product limits require a connected product catalog.</p>:submitted?<p>Demo form completed. No request was sent and no trial was activated.</p>:<form onSubmit={e=>{e.preventDefault();setSubmitted(true);}}><p>{modal==='Talk to Sales'?'Tell us how to contact you.':'Enter your details to preview the Sales Hub Professional trial.'}</p><label>Name<input required autoComplete="name"/></label><label>Work email<input type="email" required autoComplete="email"/></label><label>Company name<input required autoComplete="organization"/></label><small>Local preview only. No subscription or trial activation will occur.</small><button className="wfu-primary" type="submit">{modal==='Talk to Sales'?'Submit request':'Continue'}</button></form>}</section></div>}
 </div>;
}
