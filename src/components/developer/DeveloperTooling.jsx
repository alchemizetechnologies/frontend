import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import './DeveloperAppsMenu.css';
import './DeveloperTooling.css';

const guides = [
  {
    "id": "agents",
    "group": 0,
    "title": "Agent Tools",
    "summary": "Build reusable AI-assisted operations with validated inputs and controlled permissions.",
    "intro": "An agent tool is a narrowly scoped operation that an assistant can invoke. Keep the language model separate from the code that reads or changes business records.",
    "sections": [
      [
        "Define the contract",
        "Describe the tool name, inputs, output and failure cases. Use a schema to validate arguments before accessing data."
      ],
      [
        "Control execution",
        "Check the signed-in user’s permissions on the server. Require confirmation for consequential writes, and never let generated text bypass authorization."
      ],
      [
        "Test and observe",
        "Test malformed inputs, timeouts and duplicate requests. Record operation identifiers and outcomes without logging private customer content."
      ]
    ],
    "code": "const tool = {\n  name: \"summarize_ticket\",\n  inputSchema: { type: \"object\", properties: { ticketId: { type: \"string\" } }, required: [\"ticketId\"] }\n};",
    "task": "Design a read-only ticket summary tool and test an invalid ticket ID."
  },
  {
    "id": "mcp",
    "group": 0,
    "title": "Model Context Protocol (MCP)",
    "summary": "Connect assistants to approved data sources and tools using a structured protocol.",
    "intro": "MCP provides a common interface between an AI host and servers that expose tools, resources or prompts. An independent CRM can use an MCP server as a controlled gateway to its own APIs.",
    "sections": [
      [
        "Choose a transport",
        "Use a local stdio connection for development or a supported HTTP transport for remote clients. Keep environment credentials on the server."
      ],
      [
        "Expose bounded capabilities",
        "Start with a read-only contact lookup. Return only fields necessary for the task and validate every identifier."
      ],
      [
        "Secure and verify",
        "Authenticate remote clients, enforce per-user permissions, set timeouts and inspect tool results as untrusted data. Test connection failures and access denial."
      ]
    ],
    "code": "// Illustrative tool handler; wire into your MCP SDK\nasync function lookupContact({ id }, session) {\n  await authorize(session, \"contacts:read\");\n  return contacts.findPublicFields(id);\n}",
    "task": "Plan an MCP server exposing one read-only CRM capability."
  },
  {
    "id": "cli",
    "group": 1,
    "title": "alchemizetechnologies CLI",
    "summary": "Learn command-line workflows for local development, builds and deployments.",
    "intro": "A command-line interface makes repetitive project tasks reproducible. This independent guide uses standard npm commands for your React project rather than requiring a alchemizetechnologies account.",
    "sections": [
      [
        "Prepare the environment",
        "Install a supported Node.js release and confirm that node and npm are available. Run commands from the directory containing package.json."
      ],
      [
        "Run locally",
        "Install locked dependencies with npm ci when a lockfile exists. Start the development server and inspect the browser console."
      ],
      [
        "Build and verify",
        "Create a production bundle and preview it. Deploy the generated dist directory using your own hosting pipeline."
      ]
    ],
    "code": "node --version\nnpm --version\nnpm ci\nnpm run dev\nnpm run build\nnpm run preview",
    "task": "Run a local production build and inspect the generated dist directory."
  },
  {
    "id": "test",
    "group": 1,
    "title": "Configurable Test Accounts",
    "summary": "Create isolated test environments for different roles and subscription scenarios.",
    "intro": "Test accounts let developers verify permissions, feature flags and onboarding without touching production customer records.",
    "sections": [
      [
        "Define scenarios",
        "Create fictional administrator, editor and viewer identities. Model available features separately from user roles."
      ],
      [
        "Isolate data",
        "Use a dedicated database or tenant and synthetic fixtures. Never copy real customer records into a test environment without an approved process."
      ],
      [
        "Reset and verify",
        "Seed predictable fixtures, run permission tests, and reset test state after each run. Verify the API rejects unauthorized requests even if the UI hides an action."
      ]
    ],
    "code": "const testTenant = {\n  id: \"demo-tenant\",\n  plan: \"professional\",\n  features: [\"reports\", \"automation\"],\n  users: [{ role: \"viewer\" }]\n};",
    "task": "Create two test tenants with different feature flags and verify the viewer cannot edit records."
  },
  {
    "id": "profiles",
    "group": 1,
    "title": "Config Profiles",
    "summary": "Separate development, staging and production configuration.",
    "intro": "Configuration profiles keep environment-specific settings outside shared application logic. Public frontend settings and private backend secrets must remain separate.",
    "sections": [
      [
        "Define public settings",
        "Use environment variables for public API origins and feature flags. Vite variables prefixed with VITE_ are visible to browser users."
      ],
      [
        "Protect secrets",
        "Store API keys and database credentials on the backend or in a secret manager. Do not commit secret files."
      ],
      [
        "Validate deployments",
        "Check required settings at startup. Build and test each target profile and avoid accidentally connecting staging to production data."
      ]
    ],
    "code": "# .env.staging (public frontend settings only)\nVITE_API_BASE_URL=/api\nVITE_APP_ENV=staging\n\n# Build with the staging mode\n# npm run build -- --mode staging",
    "task": "Create separate development and staging profiles without storing any secrets in the frontend."
  },
  {
    "id": "github",
    "group": 1,
    "title": "GitHub Actions",
    "summary": "Automate dependency installation, checks and production builds.",
    "intro": "A continuous integration workflow verifies proposed changes consistently before they are merged. Deployment should be a separate controlled step with environment approvals where appropriate.",
    "sections": [
      [
        "Trigger checks",
        "Run the workflow for pull requests and pushes to the main branch. Use a lockfile for reproducible installations."
      ],
      [
        "Build the project",
        "Install dependencies, run available tests and build the frontend. Fail the job if any required check fails."
      ],
      [
        "Protect deployment",
        "Use restricted credentials, protected branches and environment approvals. Pin reviewed action revisions for production workflows."
      ]
    ],
    "code": "name: Frontend CI\non: [push, pull_request]\npermissions:\n  contents: read\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n      - run: npm run build",
    "task": "Add a CI workflow to a test repository and verify that a broken build fails."
  },
  {
    "id": "vscode",
    "group": 1,
    "title": "VS Code Extension",
    "summary": "Configure a productive editor for React, templates and configuration files.",
    "intro": "An editor setup should catch common errors early and keep formatting consistent. This guide focuses on your independent React workspace rather than a proprietary extension.",
    "sections": [
      [
        "Set up language support",
        "Enable JavaScript, TypeScript, JSX and CSS language features. Use project-local linting and formatting tools if configured."
      ],
      [
        "Share workspace settings",
        "Commit non-sensitive workspace preferences so team members get consistent formatting. Avoid settings containing machine-specific paths or credentials."
      ],
      [
        "Debug efficiently",
        "Use the integrated terminal and browser developer tools. Check import paths, filename casing and runtime errors before changing layout styles."
      ]
    ],
    "code": "{\n  \"editor.formatOnSave\": true,\n  \"editor.tabSize\": 2,\n  \"files.exclude\": { \"**/node_modules\": true }\n}",
    "task": "Create a workspace settings file and test formatting in a JSX component."
  }
];
const categories=["AI & Agent Development","Core Tooling"];
function MenuItems({onSelect}) {return categories.map((name,i)=><section className="atool-menu-column" key={name}><h3>{name}</h3>{guides.filter(g=>g.group===i).map(g=><div className="atool-menu-item" key={g.id}><button type="button" onClick={()=>onSelect(g.id)}>{g.title}</button><p>{g.summary}</p></div>)}</section>)}
export default function DeveloperTooling({onClose}) {
 const [selected,setSelected]=useState(null),[query,setQuery]=useState(''),[copied,setCopied]=useState(false),[feedback,setFeedback]=useState(null),[checked,setChecked]=useState(false),[menu,setMenu]=useState(false);const article=useRef(null);
 const guide=guides.find(g=>g.id===selected);
 function select(id){setSelected(id);setMenu(false);setCopied(false);setFeedback(null);setChecked(false);setQuery('');}
 useEffect(()=>{article.current?.scrollTo(0,0)},[selected]);
 useEffect(()=>{const handle=e=>{if(e.key==='Escape'){if(menu)setMenu(false);else if(selected)setSelected(null);else onClose?.()}};window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle)},[selected,menu,onClose]);
 const index=guides.findIndex(g=>g.id===selected);
 if(!guide)return <><button type="button" className="atool-backdrop dam-backdrop" aria-label="Close Tooling menu" onClick={onClose}/><div className="atool-dropdown dam-menu"><div className="atool-art" aria-hidden="true"><svg viewBox="0 0 240 250"><path fill="#f36b45" d="M0 78 82 30 240 135 190 250H0Z"/><rect x="20" y="65" width="195" height="145" rx="12" fill="#fff" stroke="#123b40" strokeWidth="3"/><path d="M20 91H215" stroke="#123b40" strokeWidth="3"/><rect x="34" y="106" width="65" height="85" rx="5" fill="#d9eae6"/><rect x="111" y="106" width="90" height="34" rx="5" fill="#f36b45"/><path d="M113 153h85m-85 12h65m-65 12h75" stroke="#123b40" strokeWidth="4" strokeLinecap="round"/></svg></div><MenuItems onSelect={select}/></div></>;
 return createPortal(<div className="atool-doc" role="dialog" aria-modal="true" aria-label={guide.title}><header className="atool-header"><button onClick={onClose}>← Back to developer page</button><strong>Alchemize <span>Developer Docs</span></strong><button aria-expanded={menu} onClick={()=>setMenu(!menu)}>Tooling {menu?'⌃':'⌄'}</button></header>{menu&&<div className="atool-local-menu"><MenuItems onSelect={select}/></div>}<div className="atool-layout"><aside className="atool-sidebar"><label htmlFor="atool-search">Find a tooling guide</label><input id="atool-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search documentation"/>{categories.map((name,i)=><section key={name}><h3>{name}</h3>{guides.filter(g=>g.group===i&&`${g.title} ${g.summary}`.toLowerCase().includes(query.toLowerCase())).map(g=><button key={g.id} className={selected===g.id?'atool-active':''} onClick={()=>select(g.id)}>{g.title}</button>)}</section>)}</aside><main className="atool-article" ref={article}><div className="atool-crumb">Documentation / Tooling / {categories[guide.group]}</div><span className="atool-kicker">DEVELOPER GUIDE</span><h1>{guide.title}</h1><p className="atool-lead">{guide.intro}</p><div className="atool-note">Independent implementation guide · Examples are illustrative and can be adapted to your own CRM.</div>{guide.sections.map(([title,body],i)=><section id={'atool-section-'+i} key={title}><h2>{title}</h2><p>{body}</p></section>)}<section id="atool-example"><h2>Implementation example</h2><div className="atool-code"><div><span>Example</span><button onClick={async()=>{try{await navigator.clipboard.writeText(guide.code);setCopied(true)}catch{setCopied(false)}}}>{copied?'Copied':'Copy code'}</button></div><pre><code>{guide.code}</code></pre></div></section><section id="atool-practice"><h2>Try it yourself</h2><label className="atool-task"><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/>{guide.task}</label></section><div className="atool-feedback">Was this guide useful? <button aria-pressed={feedback===true} onClick={()=>setFeedback(true)}>Yes</button><button aria-pressed={feedback===false} onClick={()=>setFeedback(false)}>No</button>{feedback!==null&&<span>Thanks for your feedback.</span>}</div><div className="atool-next">{index>0&&<button onClick={()=>select(guides[index-1].id)}>← {guides[index-1].title}</button>}{index<guides.length-1&&<button onClick={()=>select(guides[index+1].id)}>{guides[index+1].title} →</button>}</div><footer>Alchemize Developer Documentation · Tooling guides</footer></main><aside className="atool-toc"><h3>On this page</h3>{[...guide.sections.map(([title],i)=>[title,'atool-section-'+i]),['Implementation example','atool-example'],['Try it yourself','atool-practice']].map(([title,id])=><button key={id} onClick={()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})}>{title}</button>)}</aside></div></div>,document.body);
}
