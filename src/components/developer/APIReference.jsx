import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './APIReference.css';
import { apiDocs } from './APIReferenceData.js';

const brand = (value = '') => String(value).replace(/(?<![\w./@-])HubSpot(?![\w./-])/gi, 'Alchemize Technologies').replace(/\balchemizetechnologies\b/gi, 'Alchemize Technologies');
const md = (s = '') => brand(s).replace(/^> \[!([A-Z]+)\]/gm, '> **$1**').replace(/^> \[(?:accordion|tab)\] (.*)$/gm, '> **$1**').replace(/(`{3,4}\w+) theme=\{null\}/g, '$1');
// Navigation order follows the supplied reference screenshots. Existing documents are retained.
const menu = {
 'Account & Settings':['Account information','Audit Logs','Brands','IP ranges','Settings'],
 'App Management':['App Uninstalls','Feature Flags'],
 'Authentication':['API Guide','OAuth tokens'],
 'Automation':['Email templates','Sequences','Workflow actions'],
 'CMS':['Blogs','Content audit','Domains','HubDB','Media Bridge','Pages','Site Search','Source code','URL mappings','URL redirects'],
 'Communication preferences':['API Guide','Definitions','Status'],
 'Conversations':['Overview','Chat Configuration','Conversations','Custom Channels','Visitor identification'],
 'CRM':['CRM embed','Search the CRM','Understanding the CRM','Using object APIs','Activities','Associations','CRM Data Model','Exports','Extensions','Imports','Limits Tracking','Segments (Lists)','Objects','Owners','Pipelines','Properties','Property Validations'],
 'Data studio':['Datasource ingestion'], 'Events':['API Guide','Define events','Retrieve events','Send event data'],
 'Files':['API Guide','Files','Folders'], 'Marketing':['Campaigns','CTAs','Forms','Marketing Emails','Marketing Events','Single Send','Transactional Emails'],
 'Meetings':['Notetaker','Scheduler'], 'Revenue':['Payment Accounts','Payment Links','Price Books'],
 'Webhooks':['API guide','Subscriptions'], 'Webhooks journal':['Overview','Journal entries','Snapshots','Subscriptions']
};
const icons = ['⚙','▣','↗','♧','▤','▱','✉','▧','▱','ϟ','▱','⚑','◷','▣','⌘','▱'];
const norm = x => x.toLowerCase();
const tree = Object.entries(menu).map(([label, children], i)=>({label, icon:icons[i], key:label, children:children.map(name=>({label:name,key:label+'/'+name,children:[]}))}));
const overviewOrder=['2026-09-api-reference','sunsetted-and-deprecated-apis','error-handling'];
const topDocs=overviewOrder.map(id=>apiDocs.find(d=>d.id===id)).filter(Boolean);
const docNode=d=>({label:d.id===overviewOrder[0]?'Overview':d.title,key:d.id,doc:d});
const getBranch=(parent,label)=>{let node=parent.children.find(n=>!n.doc&&norm(n.label)===norm(label));if(!node){node={label,key:parent.key+'/'+label,children:[]};parent.children.push(node);}return node;};
for(const d of apiDocs){
 if(topDocs.includes(d))continue;
 let section=d.section, parts=d.category.split(' / ');
 if(section==='Settings'){section='Account & Settings';parts=['Settings',...parts];}
 if(section==='Account & Settings' && (d.id==='account-activity-api'||d.path?.includes('/activity/')))parts=['Audit Logs'];
 if(section==='CRM'&&parts[0]==='Object activation')parts=['CRM Data Model'];
 if(section==='CRM'&&parts[0]==='Guides'){
  const names={'crm-embed':'CRM embed','crm-search-api':'Search the CRM','understanding-the-crm-apis':'Understanding the CRM','using-object-apis':'Using object APIs'};
  parts=names[d.id]?[names[d.id]]:d.id==='associate-records'?['Associations']:['Extensions','Calling'];
 }
 let parent=tree.find(n=>n.label===section);if(!parent){parent={label:section,key:section,children:[]};tree.push(parent);}
 for(const part of parts)parent=getBranch(parent,part);
 parent.children.push(docNode(d));
}
// Single guide-only links are direct links; missing source sections are shown without invented API content.
function cleanTree(node){if(node.doc)return node;node.children=node.children.map(cleanTree);if(node.children.length===1&&node.children[0].doc&&!node.children[0].doc.method&&['CRM embed','Search the CRM','Understanding the CRM','Using object APIs'].includes(node.label))return {...node.children[0],label:node.label};return node;}
const generatedLandings=[];
function addLandings(node){
 if(node.doc)return;
 node.children.forEach(addLandings);
 if(!node.children.some(c=>c.doc&&!c.doc.method)){
  const children=node.children.filter(c=>c.doc||c.children?.length);
  const links=children.map(c=>{const d=c.doc||c.children.find(x=>x.doc)?.doc;return d?`- [${c.label}](?doc=${encodeURIComponent(d.id)})`: `- ${c.label}`;}).join('\n');
  const doc={id:'section-'+encodeURIComponent(node.key),title:node.label,section:node.key.split('/')[0],category:node.label,method:'',path:'',detail:'index',body:`Explore ${node.label.toLowerCase()} integration documentation.\n\n## Available documentation\n\n${links||'Review the related integration guides in the navigation.'}\n\n## Before you start\n\nConfirm account permissions, API version and required authentication. Review each endpoint contract before sending a request. Test changes in a non-production account.`};
  generatedLandings.push(doc);node.children.unshift({...docNode(doc),label:'Overview'});
 }
}
tree.forEach(addLandings);
const navigation=[...topDocs.map(docNode),...tree.map(cleanTree)];
const flatten=nodes=>nodes.flatMap(n=>n.doc?[n.doc]:flatten(n.children||[]));
const orderedDocs=flatten(navigation);
function ancestors(nodes,id,path=[]){for(const n of nodes){if(n.doc?.id===id)return path;const result=ancestors(n.children||[],id,[...path,n.key]);if(result)return result;}return null;}
function matches(n,q){return !q||`${n.label} ${n.doc?.path||''} ${n.doc?.method||''}`.toLowerCase().includes(q)||(n.children||[]).some(c=>matches(c,q));}
const pretty = value => JSON.stringify(value, null, 2);
const refName = value => value?.$ref?.split('/').pop();
const resolve = (value, spec) => refName(value) ? (spec?.components?.schemas?.[refName(value)] || value) : value;
const schemaType = value => refName(value) || (value?.type === 'array' ? `array<${schemaType(value.items)}>` : value?.type || (value?.oneOf ? 'oneOf' : 'object'));
function example(schema, spec, depth = 0, names = []) {
  if (!schema || depth > 5) return null;
  const ref = refName(schema); if (ref && names.includes(ref)) return null;
  if (ref) return example(resolve(schema, spec), spec, depth + 1, [...names, ref]);
  if (schema.example !== undefined) return schema.example;
  if (schema.default !== undefined) return schema.default;
  if (schema.enum?.length) return schema.enum[0];
  if (schema.oneOf?.length) return example(schema.oneOf[0], spec, depth + 1, names);
  if (schema.allOf) return Object.assign({}, ...schema.allOf.map(x => example(x, spec, depth + 1, names) || {}));
  if (schema.type === 'array') return [example(schema.items, spec, depth + 1, names)];
  if (schema.type === 'object' || schema.properties) return Object.fromEntries(Object.entries(schema.properties || {}).filter(([name]) => !schema.required || schema.required.includes(name)).map(([name, value]) => [name, example(value, spec, depth + 1, names)]));
  if (schema.type === 'boolean') return false;
  if (['integer', 'number'].includes(schema.type)) return 0;
  return schema.format === 'date-time' ? '2026-01-01T00:00:00Z' : 'string';
}
function Code({ value, label = 'Code' }) {
  const [copyState, setCopyState] = useState(null);
  const status = copyState?.value === value ? copyState.status : '';
  async function copy() { try { await navigator.clipboard.writeText(value); setCopyState({ value, status: 'copied' }); } catch { setCopyState({ value, status: 'failed' }); } }
  return <div className="ar-code"><div className="ar-code-head"><span>{label}</span><button type="button" onClick={copy}>{status === 'copied' ? 'Copied!' : status === 'failed' ? 'Copy failed — select text' : 'Copy code'}</button></div><pre><code>{value}</code></pre></div>;
}
function Markdown({ value }) {
  return <ReactMarkdown remarkPlugins={[remarkGfm]} components={{pre: ({children}) => <>{children}</>, code: ({className,children,...props}) => className?.startsWith('language-') || String(children).includes('\n') ? <Code label={className?.replace('language-','') || 'Code'} value={String(children).trimEnd()} /> : <code {...props}>{children}</code>, a: ({href,children}) => href?.startsWith('?doc=') ? <Link to={href}>{children}</Link> : <a href={href} target="_blank" rel="noreferrer">{children}</a>}}>{md(value)}</ReactMarkdown>;
}
function Schema({ schema, spec }) {
  if (!schema) return null;
  const root = resolve(schema, spec);
  return <div className="ar-schema"><p className="ar-muted">{schemaType(schema)}</p>{root.description && <p>{brand(root.description)}</p>}{Object.entries(root.properties || {}).map(([key, value]) => <div className="ar-property" key={key}><div><code>{key}</code> <span className="ar-muted">{schemaType(value)}{value.format ? ` · ${value.format}` : ''}</span>{root.required?.includes(key) && <span className="ar-required"> required</span>}</div>{value.description && <p>{brand(value.description)}</p>}{value.enum && <p>Allowed values: <code>{value.enum.join(', ')}</code></p>}</div>)}{root.oneOf && root.oneOf.map((item,i) => <Schema key={i} schema={item} spec={spec}/>)}</div>;
}
function RequestPanel({ doc, operation, spec }) {
 const [language,setLanguage]=useState('cURL');
 const [status,setStatus]=useState('');
 const content = operation?.requestBody?.content || {};
 const media = Object.keys(content)[0];
 const json = media === 'application/json' ? pretty(example(content[media]?.schema,spec)) : '';
 const base = spec?.servers?.[0]?.url || 'https://api.hubapi.com';
 const url = base.replace(/\/$/,'') + doc.path;
 const developerKey = operation?.security?.some(s => 'developer_hapikey' in s);
 const requestUrl = url + (developerKey ? '?hapikey=YOUR_DEVELOPER_API_KEY' : '');
 const headers = developerKey ? {} : {Authorization:'Bearer YOUR_ACCESS_TOKEN'};
 if (json) headers['Content-Type']='application/json';
 const curl = [`curl --request ${doc.method}`,`  --url '${requestUrl}'`,...Object.entries(headers).map(([k,v])=>`  --header '${k}: ${v}'`),...(json?[`  --data '${json.replace(/'/g,"'\\''")}'`]:[])].join(' \\\n');
 const js = `const response = await fetch(${JSON.stringify(requestUrl)}, ${pretty({method:doc.method,headers,...(json?{body:json}:{})})});\nif (!response.ok) throw new Error(String(response.status));\nconsole.log(await response.text());`;
 const py = `import requests\n\nresponse = requests.request(${JSON.stringify(doc.method)}, ${JSON.stringify(requestUrl)},\n    headers=${pretty(headers)}${json ? ',\n    data='+JSON.stringify(json):''})\nresponse.raise_for_status()\nprint(response.text)`;
 const responses=Object.entries(operation?.responses || {});
 const active=responses.find(([key])=>key===status)||responses[0];
 const responseSchema=active?.[1]?.content?.['application/json']?.schema;
 return <aside className="ar-request" id="ar-request-panel"><div className="ar-example-card"><div className="ar-example-header"><span>{doc.title}</span><select aria-label="Request language" value={language} onChange={e=>setLanguage(e.target.value)}>{['cURL','JavaScript','Python'].map(l=><option key={l}>{l}</option>)}</select></div><Code label={language} value={language==='cURL'?curl:language==='JavaScript'?js:py}/></div>{active&&<div className="ar-example-card"><div className="ar-response-tabs">{responses.map(([key])=><button key={key} className={active[0]===key?'active':''} onClick={()=>setStatus(key)}>{key}</button>)}</div>{responseSchema?<Code label="application/json" value={pretty(example(responseSchema,spec))}/>:<p className="ar-response-description">{brand(active[1].description||'No response body')}</p>}</div>}<p className="ar-muted">Illustrative examples only. Replace placeholders with your own credentials and required values. No live request is sent.</p>{media && media!=='application/json' && <p className="ar-muted">Request body uses {media}; supply the required body separately.</p>}</aside>;
}
export default function APIReference() {
 const [params,setParams]=useSearchParams();
 const selected=orderedDocs.find(d=>d.id===params.get('doc')) || apiDocs[0];
 const [headings,setHeadings]=useState([]); const [activeHeading,setActiveHeading]=useState(''); const [search,setSearch]=useState(''); const [mobile,setMobile]=useState(false);
 const [expanded,setExpanded]=useState({}); const [collapsed,setCollapsed]=useState(false); const [missing,setMissing]=useState(''); const searchRef=useRef(null); const mainRef=useRef(null);
 const spec=selected.spec; const operation=spec?.paths?.[selected.path]?.[selected.method.toLowerCase()];
 const q=search.trim().toLowerCase();
 useEffect(()=>{mainRef.current?.scrollTo(0,0);},[selected.id]);
 useEffect(()=>{function key(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchRef.current?.focus();}}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[]);
 useEffect(()=>{const main=mainRef.current;if(!main)return;const nodes=[...main.querySelectorAll('article h2, article h3')];const items=nodes.map((el,i)=>{el.id='ar-heading-'+i;return {id:el.id,label:el.textContent,level:el.tagName};});setHeadings(items);setActiveHeading(items[0]?.id||'');function update(){const top=main.getBoundingClientRect().top+90;let current=nodes[0];for(const el of nodes){if(el.getBoundingClientRect().top<=top)current=el;}setActiveHeading(current?.id||'');}main.addEventListener('scroll',update,{passive:true});return()=>main.removeEventListener('scroll',update);},[selected.id,missing]);
 const choose = d=>{setMissing('');setParams({doc:d.id});setMobile(false);};
 const selectedAncestors=ancestors(navigation,selected.id)||[];
 const toggle = k=>setExpanded(x=>({...x,[k]:!x[k]}));
 const index=orderedDocs.indexOf(selected);
 function renderNode(n,level=0){
  if(!matches(n,q))return null;
  if(n.doc){const d=n.doc;return <button key={n.key} onClick={()=>choose(d)} className={'ar-item '+(d.id===selected.id&&!missing?'ar-selected':'')} style={{paddingLeft:12+level*15}} aria-current={d.id===selected.id&&!missing?'page':undefined}>{d.method&&<span className={'ar-method ar-'+d.method.toLowerCase()}>{d.method}</span>}<span>{!d.method&&level>1&&d.title.endsWith(' API')?'API Guide':n.label}</span></button>;}
  const isSection=level===0;const open=isSection||!!q||selectedAncestors.includes(n.key)||!!expanded[n.key];
  return <div key={n.key} className={isSection?'ar-nav-group':''}><button className={isSection?'ar-section':'ar-category-button'} style={{paddingLeft:12+level*15}} aria-expanded={open} onClick={()=>{if(!n.children.length){setMissing(n.label);setMobile(false);mainRef.current?.scrollTo(0,0);}else if(!isSection)toggle(n.key);}}>{isSection?<span className="ar-nav-icon">{n.icon}</span>:<span className="ar-chevron">{open?'⌄':'›'}</span>}<span>{n.label}</span></button>{open&&n.children.map(child=>renderNode(child,level+1))}</div>;
 }
 const products=spec?.info?.['x-hubspot-product-tier-requirements'];
 const scopes=[...new Set((operation?.security||[]).flatMap(s=>s.oauth2||[]))];
 return <div className="ar-root"><div className="ar-toolbar"><span className="ar-version">API Reference <span className="ar-version-tag">2026-09</span></span><div className="ar-search"><input ref={searchRef} value={search} onChange={e=>{setSearch(e.target.value);setCollapsed(false);setMobile(true);}} placeholder="⌕ Search API documentation..." aria-label="Search API reference"/><kbd>Ctrl K</kbd></div><button className="ar-mobile" onClick={()=>{setCollapsed(false);setMobile(v=>!v);}}>Menu</button></div><div className={'ar-shell '+(collapsed?'ar-shell-collapsed':'')}><aside className={'ar-sidebar '+(mobile?'ar-sidebar-open':'')}><div className="ar-side-scroll"><button className="ar-collapse" aria-label="Collapse sidebar" onClick={()=>{setCollapsed(true);setMobile(false);}}>⇤</button>{navigation.map(n=>renderNode(n))}{!navigation.some(n=>matches(n,q))&&<p className="ar-muted">No matching documentation.</p>}</div><div className="ar-side-bottom">◎ English <span>☀</span></div></aside><main className="ar-main" ref={mainRef}>{collapsed&&<button className="ar-expand" onClick={()=>setCollapsed(false)}>⇥ Show navigation</button>}{missing?<article className="ar-missing"><h1>{missing}</h1><p>Documentation for this section is not included in the current source data.</p><button onClick={()=>setMissing('')}>Back to {selected.title}</button></article>:<><div className="ar-breadcrumb"><span>APIs</span><span aria-hidden="true"> / </span>{selected.section==='Overview'?'Reference':selected.category}</div><div className={'ar-content '+(!selected.method?'ar-guide':'')}><article><div className="ar-page-kicker">{selected.section!=='Overview'?selected.category.split(' / ').slice(-1)[0]:''}</div><h1>{selected.title}</h1>{selected.detail==='editorial'&&<div className="ar-note">Integration guide · General guidance, not a verified provider API contract.</div>}{selected.detail==='reconstructed'&&<div className="ar-note">Reconstructed OpenAPI: verify against the original provider specification before implementation.</div>}{selected.detail==='summary'&&<div className="ar-note">Source summary: full OpenAPI text is not included for this entry. Verify against the original provider documentation before implementation.</div>}{selected.method ? <><div className="ar-endpoint-intro"><Markdown value={selected.body}/></div><div className="ar-endpoint"><span className={'ar-method ar-'+selected.method.toLowerCase()}>{selected.method}</span><code>{selected.path}</code><button type="button" className="ar-try" onClick={()=>document.getElementById('ar-request-panel')?.scrollIntoView({behavior:'smooth',block:'nearest'})}>View example ▸</button></div></> : <Markdown value={selected.body}/>}{products&&<details open className="ar-accordion"><summary>Supported products</summary><div className="ar-product-grid">{Object.entries(products).map(([name,tier])=><div key={name}>{name}: <strong>{String(tier)}</strong></div>)}</div></details>}{operation?.security&&<details className="ar-accordion"><summary>Required scopes / authentication</summary>{scopes.length?<div className="ar-scopes">{scopes.map(s=><code key={s}>{s}</code>)}</div>:<p>{Object.keys(operation.security.reduce((a,b)=>({...a,...b}),{})).join(', ')||'No authentication specified'}</p>}<p className="ar-muted">Security alternatives are defined in the original OpenAPI specification.</p></details>}{operation?.parameters?.length>0&&<section><h2>Parameters</h2>{operation.parameters.map((p,i)=><div className="ar-property" key={i}><code>{p.name}</code> <span className="ar-muted">{p.in} · {schemaType(p.schema)}</span>{p.required&&<span className="ar-required"> required</span>}<p>{brand(p.description||'')}</p></div>)}</section>}{operation?.requestBody&&<section><h2>Request body</h2>{Object.entries(operation.requestBody.content||{}).map(([type,content])=><div key={type}><p>{type}</p><Schema schema={content.schema} spec={spec}/></div>)}</section>}{operation?.responses&&<section><h2>Responses</h2>{Object.entries(operation.responses).map(([status,r])=><details key={status} className="ar-accordion"><summary>{status} — {brand(r.description||'Response')}</summary>{Object.entries(r.content||{}).map(([type,c])=><Schema key={type} schema={c.schema} spec={spec}/>)}</details>)}</section>}{selected.openapi&&<details className="ar-accordion"><summary>Complete OpenAPI specification</summary><Code label="YAML" value={selected.openapi}/></details>}<div className="ar-pagination">{orderedDocs[index-1]&&<button onClick={()=>choose(orderedDocs[index-1])}>← {orderedDocs[index-1].title}</button>}{orderedDocs[index+1]&&<button onClick={()=>choose(orderedDocs[index+1])}>{orderedDocs[index+1].title} →</button>}</div></article>{selected.method&&<RequestPanel key={selected.id} doc={selected} operation={operation} spec={spec}/>} {!selected.method&&headings.length>0&&<aside className="ar-toc" aria-label="On this page"><strong>On this page</strong>{headings.map(h=><button key={h.id} className={(h.level==='H3'?'ar-toc-sub ':'')+(activeHeading===h.id?'active':'')} onClick={()=>{const el=document.getElementById(h.id);if(el&&mainRef.current){mainRef.current.scrollTo({top:mainRef.current.scrollTop+el.getBoundingClientRect().top-mainRef.current.getBoundingClientRect().top-24,behavior:'smooth'});setActiveHeading(h.id);}}}>{h.label}</button>)}</aside>}</div></>}<footer className="ar-footer"><strong>Alchemize Technologies Developers</strong><div>Copyright © 2026 Alchemize Technologies</div></footer></main></div></div>;
}
