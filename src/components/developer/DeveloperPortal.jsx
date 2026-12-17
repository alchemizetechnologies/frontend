import {lazy,Suspense,useState,useEffect,useRef} from "react";
import {useNavigate, useLocation} from "react-router-dom";
import "./DeveloperPortal.css";
import DeveloperHeader from "./DeveloperHeader.jsx";
import Footer from "./DeveloperFooter";
const APIReference = lazy(() => import("./APIReference"));
const PAGES = {
"reference-speed": {"title": "Site Speed Dashboard", "summary": "Measure website performance and identify optimization opportunities.", "group": "Reference", "sections": [["Measure page performance", [["text", "Use browser Lighthouse or your own monitoring pipeline to collect LCP, INP and CLS."]]], ["Review results", [["text", "Compare mobile and desktop results, identify large assets and slow requests."]]], ["Improve and retest", [["text", "Compress images, reduce JavaScript and compare measurements under consistent conditions."]]]], "code": "npm run build\nnpm run preview"},
"reference-design": {"title": "Design Manager", "summary": "Create and maintain reusable design assets in your workspace.", "group": "Reference", "sections": [["Organize assets", [["text", "Keep templates, stylesheets, scripts and modules in clearly named folders."]]], ["Edit and save", [["text", "Create a file using the File menu, edit the source and save a local draft."]]], ["Preview and validate", [["text", "Review rendering, accessibility and responsive behavior before publishing."]]]], "code": "<section className=\"hero\">Welcome</section>"},
"reference-blocks": {"title": "CMS building blocks", "summary": "Combine templates, modules, fields and sections into reusable pages.", "group": "Reference", "sections": [["Templates and sections", [["text", "Define a consistent page shell and compose reusable sections."]]], ["Modules and fields", [["text", "Expose validated content fields through component props."]]], ["Theme settings", [["text", "Use shared CSS variables to keep styling consistent."]]]], "code": "const module = { type: \"hero\", heading: \"Welcome\" };"},
"reference-local": {"title": "Local development tooling", "summary": "Build and test your Alchemize React application locally.", "group": "Reference", "sections": [["Prepare your workspace", [["text", "Install Node.js and open the project directory in your editor."]]], ["Start development", [["text", "Install dependencies and start Vite. Review errors in the terminal and browser."]]], ["Build for release", [["text", "Build and preview the production bundle before deploying it."]]]], "code": "npm install\nnpm run dev\nnpm run build"},
"reference-hubl": {"title": "HubL reference", "summary": "Learn template syntax using illustrative examples for conditional content and loops.", "group": "Reference", "sections": [["Variables", [["text", "Use double braces to render a template variable. React uses JSX expressions instead."]]], ["Conditions and loops", [["text", "Use conditional blocks to choose content and iterate through collections."]]], ["Safe rendering", [["text", "Escape untrusted content. HubL examples require a compatible template engine; they do not execute in React."]]]], "code": "{% if name %}\n  <h1>{{ name }}</h1>\n{% endif %}\n{% for item in items %}\n  <p>{{ item.title }}</p>\n{% endfor %}"},
  "cms-overview": {
    "title": "CMS Development Overview",
    "summary": "Understand the building blocks of a flexible, data-connected website.",
    "group": "CMS",
    "sections": [
      [
        "Plan the architecture",
        [
          [
            "text",
            "Separate page content, presentation, and data access. Store structured content in a database and expose only the fields that the public website needs."
          ]
        ]
      ],
      [
        "Create reusable building blocks",
        [
          [
            "text",
            "Start with a shared header, footer, page shell and small content modules. Define consistent spacing, colors and typography through design tokens."
          ]
        ]
      ],
      [
        "Publish with confidence",
        [
          [
            "text",
            "Keep draft and published versions separate. Preview changes, validate links and run accessibility checks before making a page public."
          ]
        ]
      ]
    ],
    "code": "const page = {\n  slug: \"welcome\",\n  status: \"draft\",\n  blocks: [{ type: \"hero\", heading: \"Welcome\" }]\n};",
    "task": "Build a draft page using a hero and a reusable call-to-action module.",
    "intro": "A content management system separates editorial work from application code. Developers establish reusable building blocks, while content editors compose pages without rebuilding the application."
  },
  "cms-themes": {
    "title": "Designing & Theming Websites",
    "summary": "Create consistent templates, themes and reusable React modules.",
    "group": "CMS",
    "sections": [
      [
        "Design tokens",
        [
          [
            "text",
            "Use CSS custom properties for brand colors, spacing, corner radii and typography. Keep tokens semantic so themes can change without rewriting components."
          ]
        ]
      ],
      [
        "Build a component library",
        [
          [
            "text",
            "Create modules with clear props and sensible defaults. Use a shared layout component for common page structure."
          ]
        ]
      ],
      [
        "Support responsive editing",
        [
          [
            "text",
            "Test modules with long headings, missing images, narrow screens and keyboard navigation. Give editors meaningful field labels."
          ]
        ]
      ]
    ],
    "code": ":root {\n  --brand: #075e62;\n  --space: 1rem;\n}\n.hero { padding: calc(var(--space) * 3); }",
    "task": "Create two page templates that share a single theme.",
    "intro": "A theme is a contract between designers and developers. It should define visual rules and configurable components rather than forcing editors to work with raw markup."
  },
  "cms-reference": {
    "title": "CMS Reference Docs",
    "summary": "Explore module fields, content schemas, rendering and data interfaces.",
    "group": "CMS",
    "sections": [
      [
        "Field definitions",
        [
          [
            "text",
            "Give every field a stable key, data type, default value and validation rule. Common types include text, rich text, image, number and boolean."
          ]
        ]
      ],
      [
        "Rendering rules",
        [
          [
            "text",
            "Render validated content through an allowlisted component registry. Avoid executing editor-provided JavaScript or inserting unsanitized HTML."
          ]
        ]
      ],
      [
        "Data contracts",
        [
          [
            "text",
            "Use versioned JSON schemas for stored modules. Document required fields, optional fields and migrations when the schema changes."
          ]
        ]
      ]
    ],
    "code": "const schema = {\n  heading: { type: \"string\", required: true },\n  showButton: { type: \"boolean\", default: false }\n};",
    "task": "Define a schema for a testimonial module with author and quotation fields.",
    "intro": "A reference guide documents the interfaces that connect editors, rendering components and storage. The examples here describe a proposed independent React CMS, not an existing vendor API."
  },
  "cms-accessibility": {
    "title": "Accessibility Guidelines (WCAG)",
    "summary": "Make websites usable with keyboards, assistive technologies and different viewing needs.",
    "group": "CMS",
    "sections": [
      [
        "Structure and navigation",
        [
          [
            "text",
            "Provide a descriptive page title, meaningful headings, landmarks and a skip link. Use native buttons for actions and links for navigation."
          ]
        ]
      ],
      [
        "Visual clarity",
        [
          [
            "text",
            "Aim for WCAG AA contrast: 4.5:1 for ordinary text and 3:1 for large text. Avoid communicating information through color alone."
          ]
        ]
      ],
      [
        "Interaction testing",
        [
          [
            "text",
            "Test every interactive control using the keyboard. Preserve visible focus, label input fields, and provide understandable errors. Automated checks supplement manual testing."
          ]
        ]
      ]
    ],
    "code": "<label htmlFor=\"email\">Email address</label>\n<input id=\"email\" type=\"email\" required />\n<button type=\"submit\">Subscribe</button>",
    "task": "Complete a form using only the keyboard and verify that errors can be understood.",
    "intro": "Accessibility is part of the design and development process. Use semantic HTML first, then add additional accessibility attributes only where native elements are insufficient."
  },
  "cms-performance": {
    "title": "CMS Speed and Optimization Guide",
    "summary": "Improve loading speed, responsiveness and visual stability.",
    "group": "CMS",
    "sections": [
      [
        "Optimize assets",
        [
          [
            "text",
            "Serve appropriately sized compressed images. Reserve image dimensions to prevent layout movement and lazy-load below-the-fold media."
          ]
        ]
      ],
      [
        "Reduce JavaScript",
        [
          [
            "text",
            "Split heavy routes, remove unused packages and defer nonessential scripts. Cache static assets using versioned filenames."
          ]
        ]
      ],
      [
        "Measure outcomes",
        [
          [
            "text",
            "Track Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift. Compare measurements under similar network and device conditions."
          ]
        ]
      ]
    ],
    "code": "<img src=\"/images/card.webp\"\n  width=\"640\" height=\"360\"\n  loading=\"lazy\" alt=\"Product overview\" />",
    "task": "Measure a page, optimize its largest asset, and compare the results.",
    "intro": "Fast websites deliver the smallest useful initial payload and avoid unnecessary work on the browser main thread. Measure real user experience before and after optimization."
  },
  "cms-personalization": {
    "title": "Dynamic Content & Personalization",
    "summary": "Use customer context to deliver relevant content without exposing private data.",
    "group": "CMS",
    "sections": [
      [
        "Define audience rules",
        [
          [
            "text",
            "Use explicit business rules such as customer lifecycle stage or preferred language. Avoid collecting information that is not necessary for the experience."
          ]
        ]
      ],
      [
        "Connect CRM data safely",
        [
          [
            "text",
            "Fetch permitted customer attributes through an authenticated backend. Never expose CRM credentials or unrestricted records to the browser."
          ]
        ]
      ],
      [
        "Choose fallback content",
        [
          [
            "text",
            "Render generic content when identity or data is unavailable. Test each audience variation and prevent private responses from entering public caches."
          ]
        ]
      ]
    ],
    "code": "const heading = profile?.firstName\n  ? `Welcome, ${profile.firstName}`\n  : \"Welcome to our website\";",
    "task": "Design a generic landing page and a separate authenticated customer variation.",
    "intro": "Personalization adapts a page to an audience or authenticated customer. Start with a useful default experience and add targeted variations only where they provide clear value."
  },
  "cms-memberships": {
    "title": "Memberships",
    "summary": "Build protected content areas and role-based customer experiences.",
    "group": "CMS",
    "sections": [
      [
        "Establish identity",
        [
          [
            "text",
            "Use a trusted identity provider or secure backend session. Avoid storing passwords or privileged credentials in frontend code."
          ]
        ]
      ],
      [
        "Enforce access on the server",
        [
          [
            "text",
            "Validate the session and permission for every protected API request. Hiding React components is not a security boundary."
          ]
        ]
      ],
      [
        "Manage membership lifecycle",
        [
          [
            "text",
            "Provide invitation, account recovery, access revocation and session expiry flows. Log administrative permission changes."
          ]
        ]
      ]
    ],
    "code": "# Illustrative backend authorization\nif not session_user:\n    raise HTTPException(status_code=401)\nif not can_view(session_user, page):\n    raise HTTPException(status_code=403)",
    "task": "Verify that an unauthorized account cannot retrieve protected content directly from the API.",
    "intro": "A membership area gives authorized users access to content that is not available publicly. Authentication establishes identity; authorization decides which resources that identity may access."
  },
  "cms-languages": {
    "title": "Multi-language Content",
    "summary": "Organize translations, language variants and locale-aware pages.",
    "group": "CMS",
    "sections": [
      [
        "Model translations",
        [
          [
            "text",
            "Store a stable content identifier and separate locale-specific variants. Track translation status independently from publication status."
          ]
        ]
      ],
      [
        "Use clear URLs",
        [
          [
            "text",
            "Assign distinct URLs such as /en/about and /hi/about. Provide language switching and matching alternate-language metadata for published equivalents."
          ]
        ]
      ],
      [
        "Format for the locale",
        [
          [
            "text",
            "Use the Intl API for dates and numbers. Test long translations, right-to-left layouts where relevant, and a documented fallback language."
          ]
        ]
      ]
    ],
    "code": "const price = new Intl.NumberFormat(\"en-IN\", {\n  style: \"currency\", currency: \"INR\"\n}).format(2499);",
    "task": "Create two language variants of one page and test the language switch.",
    "intro": "A multilingual website should let each language version evolve while keeping translations linked to the same underlying content. Locale selection should be predictable and reversible."
  },
  "cms-functions": {
    "title": "Serverless Functions",
    "summary": "Add secure backend operations and integrations to your content platform.",
    "group": "CMS",
    "sections": [
      [
        "Define a narrow interface",
        [
          [
            "text",
            "Specify the accepted input, response shape and error behavior. Validate requests before performing external operations."
          ]
        ]
      ],
      [
        "Protect integrations",
        [
          [
            "text",
            "Keep secrets in the runtime environment, check authorization, set timeouts and apply rate limits. Restrict external destinations to those needed by the integration."
          ]
        ]
      ],
      [
        "Design for reliability",
        [
          [
            "text",
            "Use idempotency for retried operations, structured logs without sensitive data, and a queue for work that exceeds request time limits."
          ]
        ]
      ]
    ],
    "code": "// Frontend calls your own backend\nconst response = await fetch(\"/api/contact\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ email })\n});",
    "task": "Design a validated contact-form endpoint with rate limiting and duplicate prevention.",
    "intro": "Serverless functions execute backend logic on demand. They are useful for short-lived operations such as validating a form or contacting an external service, without placing secrets in the browser."
  },
  "tooling-agents": {
    "title": "Agent Tools",
    "summary": "Build reusable AI-assisted operations with validated inputs and controlled permissions.",
    "group": "Tooling",
    "sections": [
      [
        "Define the contract",
        [
          [
            "text",
            "Describe the tool name, inputs, output and failure cases. Use a schema to validate arguments before accessing data."
          ]
        ]
      ],
      [
        "Control execution",
        [
          [
            "text",
            "Check the signed-in user’s permissions on the server. Require confirmation for consequential writes, and never let generated text bypass authorization."
          ]
        ]
      ],
      [
        "Test and observe",
        [
          [
            "text",
            "Test malformed inputs, timeouts and duplicate requests. Record operation identifiers and outcomes without logging private customer content."
          ]
        ]
      ]
    ],
    "code": "const tool = {\n  name: \"summarize_ticket\",\n  inputSchema: { type: \"object\", properties: { ticketId: { type: \"string\" } }, required: [\"ticketId\"] }\n};",
    "task": "Design a read-only ticket summary tool and test an invalid ticket ID.",
    "intro": "An agent tool is a narrowly scoped operation that an assistant can invoke. Keep the language model separate from the code that reads or changes business records."
  },
  "tooling-mcp": {
    "title": "Model Context Protocol (MCP)",
    "summary": "Connect assistants to approved data sources and tools using a structured protocol.",
    "group": "Tooling",
    "sections": [
      [
        "Choose a transport",
        [
          [
            "text",
            "Use a local stdio connection for development or a supported HTTP transport for remote clients. Keep environment credentials on the server."
          ]
        ]
      ],
      [
        "Expose bounded capabilities",
        [
          [
            "text",
            "Start with a read-only contact lookup. Return only fields necessary for the task and validate every identifier."
          ]
        ]
      ],
      [
        "Secure and verify",
        [
          [
            "text",
            "Authenticate remote clients, enforce per-user permissions, set timeouts and inspect tool results as untrusted data. Test connection failures and access denial."
          ]
        ]
      ]
    ],
    "code": "// Illustrative tool handler; wire into your MCP SDK\nasync function lookupContact({ id }, session) {\n  await authorize(session, \"contacts:read\");\n  return contacts.findPublicFields(id);\n}",
    "task": "Plan an MCP server exposing one read-only CRM capability.",
    "intro": "MCP provides a common interface between an AI host and servers that expose tools, resources or prompts. An independent CRM can use an MCP server as a controlled gateway to its own APIs."
  },
  "tooling-cli": {
    "title": "alchemizetechnologies CLI",
    "summary": "Learn command-line workflows for local development, builds and deployments.",
    "group": "Tooling",
    "sections": [
      [
        "Prepare the environment",
        [
          [
            "text",
            "Install a supported Node.js release and confirm that node and npm are available. Run commands from the directory containing package.json."
          ]
        ]
      ],
      [
        "Run locally",
        [
          [
            "text",
            "Install locked dependencies with npm ci when a lockfile exists. Start the development server and inspect the browser console."
          ]
        ]
      ],
      [
        "Build and verify",
        [
          [
            "text",
            "Create a production bundle and preview it. Deploy the generated dist directory using your own hosting pipeline."
          ]
        ]
      ]
    ],
    "code": "node --version\nnpm --version\nnpm ci\nnpm run dev\nnpm run build\nnpm run preview",
    "task": "Run a local production build and inspect the generated dist directory.",
    "intro": "A command-line interface makes repetitive project tasks reproducible. This independent guide uses standard npm commands for your React project rather than requiring a alchemizetechnologies account."
  },
  "tooling-test": {
    "title": "Configurable Test Accounts",
    "summary": "Create isolated test environments for different roles and subscription scenarios.",
    "group": "Tooling",
    "sections": [
      [
        "Define scenarios",
        [
          [
            "text",
            "Create fictional administrator, editor and viewer identities. Model available features separately from user roles."
          ]
        ]
      ],
      [
        "Isolate data",
        [
          [
            "text",
            "Use a dedicated database or tenant and synthetic fixtures. Never copy real customer records into a test environment without an approved process."
          ]
        ]
      ],
      [
        "Reset and verify",
        [
          [
            "text",
            "Seed predictable fixtures, run permission tests, and reset test state after each run. Verify the API rejects unauthorized requests even if the UI hides an action."
          ]
        ]
      ]
    ],
    "code": "const testTenant = {\n  id: \"demo-tenant\",\n  plan: \"professional\",\n  features: [\"reports\", \"automation\"],\n  users: [{ role: \"viewer\" }]\n};",
    "task": "Create two test tenants with different feature flags and verify the viewer cannot edit records.",
    "intro": "Test accounts let developers verify permissions, feature flags and onboarding without touching production customer records."
  },
  "tooling-profiles": {
    "title": "Config Profiles",
    "summary": "Separate development, staging and production configuration.",
    "group": "Tooling",
    "sections": [
      [
        "Define public settings",
        [
          [
            "text",
            "Use environment variables for public API origins and feature flags. Vite variables prefixed with VITE_ are visible to browser users."
          ]
        ]
      ],
      [
        "Protect secrets",
        [
          [
            "text",
            "Store API keys and database credentials on the backend or in a secret manager. Do not commit secret files."
          ]
        ]
      ],
      [
        "Validate deployments",
        [
          [
            "text",
            "Check required settings at startup. Build and test each target profile and avoid accidentally connecting staging to production data."
          ]
        ]
      ]
    ],
    "code": "# .env.staging (public frontend settings only)\nVITE_API_BASE_URL=/api\nVITE_APP_ENV=staging\n\n# Build with the staging mode\n# npm run build -- --mode staging",
    "task": "Create separate development and staging profiles without storing any secrets in the frontend.",
    "intro": "Configuration profiles keep environment-specific settings outside shared application logic. Public frontend settings and private backend secrets must remain separate."
  },
  "tooling-github": {
    "title": "GitHub Actions",
    "summary": "Automate dependency installation, checks and production builds.",
    "group": "Tooling",
    "sections": [
      [
        "Trigger checks",
        [
          [
            "text",
            "Run the workflow for pull requests and pushes to the main branch. Use a lockfile for reproducible installations."
          ]
        ]
      ],
      [
        "Build the project",
        [
          [
            "text",
            "Install dependencies, run available tests and build the frontend. Fail the job if any required check fails."
          ]
        ]
      ],
      [
        "Protect deployment",
        [
          [
            "text",
            "Use restricted credentials, protected branches and environment approvals. Pin reviewed action revisions for production workflows."
          ]
        ]
      ]
    ],
    "code": "name: Frontend CI\non: [push, pull_request]\npermissions:\n  contents: read\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n      - run: npm run build",
    "task": "Add a CI workflow to a test repository and verify that a broken build fails.",
    "intro": "A continuous integration workflow verifies proposed changes consistently before they are merged. Deployment should be a separate controlled step with environment approvals where appropriate."
  },
  "tooling-vscode": {
    "title": "VS Code Extension",
    "summary": "Configure a productive editor for React, templates and configuration files.",
    "group": "Tooling",
    "sections": [
      [
        "Set up language support",
        [
          [
            "text",
            "Enable JavaScript, TypeScript, JSX and CSS language features. Use project-local linting and formatting tools if configured."
          ]
        ]
      ],
      [
        "Share workspace settings",
        [
          [
            "text",
            "Commit non-sensitive workspace preferences so team members get consistent formatting. Avoid settings containing machine-specific paths or credentials."
          ]
        ]
      ],
      [
        "Debug efficiently",
        [
          [
            "text",
            "Use the integrated terminal and browser developer tools. Check import paths, filename casing and runtime errors before changing layout styles."
          ]
        ]
      ]
    ],
    "code": "{\n  \"editor.formatOnSave\": true,\n  \"editor.tabSize\": 2,\n  \"files.exclude\": { \"**/node_modules\": true }\n}",
    "task": "Create a workspace settings file and test formatting in a JSX component.",
    "intro": "An editor setup should catch common errors early and keep formatting consistent. This guide focuses on your independent React workspace rather than a proprietary extension."
  },
  "marketplace-integration": {
    "title": "Building an App Integration",
    "summary": "Connect your application to a CRM using authorized APIs and reusable extensions.",
    "group": "Marketplace",
    "sections": [
      [
        "Plan the integration",
        [
          [
            "text",
            "Identify which records your app needs and whether it reads or writes them. Define a minimal set of permissions, record mappings and expected error responses."
          ]
        ]
      ],
      [
        "Implement secure authorization",
        [
          [
            "text",
            "Use OAuth authorization code flow with PKCE where supported. Validate state, exchange codes on the backend, encrypt tokens at rest and isolate credentials per tenant."
          ]
        ]
      ],
      [
        "Prepare for distribution",
        [
          [
            "text",
            "Test installation, refresh, revocation and uninstall. Use idempotent webhook processing, retry transient failures and provide a clear setup guide."
          ]
        ]
      ]
    ],
    "code": "const integration = {\n  name: \"Contact sync\",\n  scopes: [\"contacts:read\"],\n  webhookEvents: [\"contact.updated\"]\n};\n// Example manifest for your own platform.",
    "task": "Build a read-only contact sync prototype and test access denial.",
    "intro": "Build an integration around a clear customer problem, a documented API contract and a reliable authorization flow."
  },
  "marketplace-partner": {
    "title": "Become a Partner",
    "summary": "Prepare your product, support process and business profile for a partner ecosystem.",
    "group": "Marketplace",
    "sections": [
      [
        "Define your value proposition",
        [
          [
            "text",
            "Describe the customer problem, target audience and measurable outcomes. Prepare a short product demonstration and a clear explanation of prerequisites."
          ]
        ]
      ],
      [
        "Prepare a review package",
        [
          [
            "text",
            "Document privacy practices, data retention, permissions, security testing and support contacts. Make pricing and installation requirements transparent."
          ]
        ]
      ],
      [
        "Plan ongoing support",
        [
          [
            "text",
            "Assign ownership for incident response, version upgrades and customer onboarding. Set expectations for response times and communicate breaking changes in advance."
          ]
        ]
      ]
    ],
    "code": "{\n  \"productName\": \"Contact Sync\",\n  \"supportContact\": \"support@example.com\",\n  \"reviewStatus\": \"draft\",\n  \"securityReviewComplete\": false\n}",
    "task": "Create a partner readiness checklist and assign an owner to each item.",
    "intro": "A partner program can connect independent developers with customers, implementation teams and other product builders. The following is a proposed readiness guide, not an active certification program."
  },
  "marketplace-themes": {
    "title": "Building Themes & Templates",
    "summary": "Create reusable website themes, page layouts and configurable content modules.",
    "group": "Marketplace",
    "sections": [
      [
        "Define design tokens",
        [
          [
            "text",
            "Use CSS custom properties for typography, spacing, colors and borders. Provide accessible defaults and test contrast in all supported variants."
          ]
        ]
      ],
      [
        "Create reusable templates",
        [
          [
            "text",
            "Build React layouts with configurable sections and sensible defaults. Separate content data from rendering and validate module properties."
          ]
        ]
      ],
      [
        "Package and test",
        [
          [
            "text",
            "Include installation instructions, sample content and a versioned manifest. Test mobile layouts, keyboard navigation and performance before distributing the theme."
          ]
        ]
      ]
    ],
    "code": "export default function Hero({ title, description }) {\n  return (\n    <section className=\"theme-hero\">\n      <h1>{title}</h1>\n      <p>{description}</p>\n    </section>\n  );\n}",
    "task": "Build a configurable hero module and test it at three viewport widths.",
    "intro": "A theme packages visual rules and reusable components so website editors can create consistent pages without editing source code."
  },
  "marketplace-why": {
    "title": "Why Build for the Marketplace",
    "summary": "Explore distribution opportunities, customer discovery and sustainable product growth.",
    "group": "Marketplace",
    "sections": [
      [
        "Find an underserved need",
        [
          [
            "text",
            "Interview potential customers and examine recurring manual tasks. Choose a narrowly scoped problem and validate demand before investing in a large feature set."
          ]
        ]
      ],
      [
        "Design a trustworthy listing",
        [
          [
            "text",
            "Explain what the product does, which permissions it requires, how it is priced and where users can get help. Use accurate screenshots and avoid unsupported claims."
          ]
        ]
      ],
      [
        "Measure and improve",
        [
          [
            "text",
            "Track installation completion, active usage and support requests with privacy-conscious analytics. Prioritize improvements that reduce friction and improve customer outcomes."
          ]
        ]
      ]
    ],
    "code": "const metrics = {\n  listingViews: 0,\n  completedInstalls: 0,\n  activeAccounts: 0\n};\nconst conversion = metrics.listingViews\n  ? metrics.completedInstalls / metrics.listingViews\n  : 0;",
    "task": "Draft a marketplace listing and define three measurable success criteria.",
    "intro": "A marketplace helps customers discover compatible products and gives builders a structured way to distribute integrations and themes. This guide describes an independent marketplace strategy."
  },
  "apps-management": {
    "title": "App Management Overview",
    "summary": "Manage application identity, permissions and distribution.",
    "group": "Apps",
    "sections": [
      [
        "Application inventory",
        [
          [
            "text",
            "Record the owner, installation state, environment and granted permissions of each app."
          ]
        ]
      ],
      [
        "Authentication",
        [
          [
            "text",
            "Use server-side token storage and rotate credentials when needed."
          ]
        ]
      ],
      [
        "Distribution",
        [
          [
            "text",
            "Test installation and removal in an isolated tenant."
          ]
        ]
      ]
    ],
    "intro": "Manage application identity, permissions and distribution. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the app management overview configuration in a test workspace before using it in production."
  },
  "apps-extensions": {
    "title": "Building CRM UI Extensions",
    "summary": "Build React-based cards for CRM records.",
    "group": "Apps",
    "sections": [
      [
        "Design the card",
        [
          [
            "text",
            "Choose a record context and display useful fields without exposing sensitive data."
          ]
        ]
      ],
      [
        "Build the component",
        [
          [
            "text",
            "Use accessible labels, loading and error states, and a typed API client."
          ]
        ]
      ],
      [
        "Test interactions",
        [
          [
            "text",
            "Check empty data, permissions and keyboard navigation."
          ]
        ]
      ]
    ],
    "intro": "Build React-based cards for CRM records. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the building crm ui extensions configuration in a test workspace before using it in production."
  },
  "apps-workflow": {
    "title": "Workflow Actions & Automation",
    "summary": "Create reusable automation actions.",
    "group": "Apps",
    "sections": [
      [
        "Define input",
        [
          [
            "text",
            "Validate each field against a schema."
          ]
        ]
      ],
      [
        "Execute safely",
        [
          [
            "text",
            "Authorize the actor and use an idempotency key for writes."
          ]
        ]
      ],
      [
        "Handle results",
        [
          [
            "text",
            "Return predictable output and record failures for review."
          ]
        ]
      ]
    ],
    "intro": "Create reusable automation actions. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the workflow actions & automation configuration in a test workspace before using it in production."
  },
  "apps-objects": {
    "title": "App Objects",
    "summary": "Extend the CRM with application-specific objects.",
    "group": "Apps",
    "sections": [
      [
        "Model records",
        [
          [
            "text",
            "Choose stable IDs and property types."
          ]
        ]
      ],
      [
        "Define relationships",
        [
          [
            "text",
            "Connect objects with explicit associations and tenant ownership."
          ]
        ]
      ],
      [
        "Validate changes",
        [
          [
            "text",
            "Test migrations and enforce permissions on all queries."
          ]
        ]
      ]
    ],
    "intro": "Extend the CRM with application-specific objects. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the app objects configuration in a test workspace before using it in production."
  },
  "apps-events": {
    "title": "App Events",
    "summary": "Send useful activity data to CRM records.",
    "group": "Apps",
    "sections": [
      [
        "Design an event",
        [
          [
            "text",
            "Include a stable event ID, timestamp and record association."
          ]
        ]
      ],
      [
        "Accept delivery",
        [
          [
            "text",
            "Validate the payload and deduplicate retries."
          ]
        ]
      ],
      [
        "Observe",
        [
          [
            "text",
            "Track processing failures without logging private data."
          ]
        ]
      ]
    ],
    "intro": "Send useful activity data to CRM records. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the app events configuration in a test workspace before using it in production."
  },
  "apps-models": {
    "title": "Custom Objects & Data Models",
    "summary": "Design schemas and associations for business data.",
    "group": "Apps",
    "sections": [
      [
        "Define schema",
        [
          [
            "text",
            "List fields, types, constraints and required values."
          ]
        ]
      ],
      [
        "Manage relationships",
        [
          [
            "text",
            "Use foreign keys or association records for predictable queries."
          ]
        ]
      ],
      [
        "Evolve the schema",
        [
          [
            "text",
            "Version changes and backfill existing records before enforcing constraints."
          ]
        ]
      ]
    ],
    "intro": "Design schemas and associations for business data. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the custom objects & data models configuration in a test workspace before using it in production."
  },
  "quickstart": {
    "title": "Quickstart",
    "summary": "Build and deploy a simple starter app.",
    "group": "Get Started",
    "sections": [
      [
        "Set up your local environment",
        [
          [
            "text",
            "Before getting started, install the latest version of the alchemizetechnologies CLI. In a terminal window, run the following command:"
          ],
          [
            "code",
            "npm install -g @alchemizetechnologies/cli"
          ],
          [
            "warning",
            "The reference screenshot recommends CLI 8.19.0. Check your installed version using hs --version."
          ],
          [
            "text",
            "Authenticate your alchemizetechnologies account and follow the prompts to generate a Personal Access Key. Select a default account if desired. You can change it using hs account use."
          ],
          [
            "code",
            "hs account auth"
          ]
        ]
      ],
      [
        "Create and upload a project",
        [
          [
            "text",
            "1. Get started — initialize your project using the CLI."
          ],
          [
            "code",
            "hs get-started"
          ],
          [
            "text",
            "2. Configure your project details. Following the prompts, select App."
          ],
          [
            "terminal",
            "? Are you looking to build apps or CMS assets?\n❯ App\n  CMS assets\n\n↑↓ navigate · ↵ select"
          ],
          [
            "text",
            "Give your project a name. Set your project’s local directory (by default this will be your current working directory). Upload your project to alchemizetechnologies to initialize the first build and deploy."
          ],
          [
            "code",
            "hs project upload"
          ]
        ]
      ],
      [
        "Install the app and set up the card",
        [
          [
            "text",
            "1. Install the app. After your project builds and deploys, press Enter in the terminal to open the installation page. Review the permissions and confirm that you trust the app you built, then click Connect App. On the success page, click Continue to manage App Card view."
          ],
          [
            "text",
            "2. Set the card location. Click Manage locations, select Get Started App Card to add it to the middle column of the default contact record view, and click Save. Then click Complete card setup."
          ]
        ]
      ],
      [
        "Run the local development server",
        [
          [
            "text",
            "1. Start local development. Navigate into your project directory and start the development server."
          ],
          [
            "code",
            "cd your-project-name\nhs project dev"
          ],
          [
            "text",
            "Select the account to use for testing, or create a new test or sandbox account."
          ],
          [
            "warning",
            "As of Chrome version 142, the reference guide describes a local network access permission prompt for app.alchemizetechnologies.com. Only grant access to a trusted development session."
          ],
          [
            "text",
            "The Local Dev Panel displays project information, build numbers and the last updated time."
          ],
          [
            "text",
            "2. Preview your app card. Click Preview next to Get Started App Card, open a contact and find the card in the Overview tab. The Developing locally badge indicates an active development session."
          ],
          [
            "text",
            "3. Continue local development. React/TypeScript changes are picked up locally; JSON configuration changes require a project upload or Upload and build."
          ],
          [
            "code",
            "hs project upload"
          ],
          [
            "text",
            "Example: update the EmptyState title, layout and spacing in your app card."
          ],
          [
            "code",
            "import { EmptyState, Text, alchemizetechnologies } from '@alchemizetechnologies/ui-extensions';\n\nalchemizetechnologies.extend<'crm.record.tab'>(() => (\n  <EmptyState title=\"Updated!\" layout=\"horizontal\" flush={true} imageName=\"building\">\n    <Text>Explore app card customization.</Text>\n  </EmptyState>\n));"
          ]
        ]
      ],
      [
        "Next steps",
        [
          [
            "text",
            "Explore App configuration, Manage apps in alchemizetechnologies, Create app cards, Fetching data for UI extensions and UI extension components."
          ]
        ]
      ]
    ]
  },
  "create-app": {
    "title": "Create a new app using the CLI",
    "summary": "Create and customize a new integration app.",
    "group": "Apps",
    "sections": [
      [
        "Prerequisites",
        [
          [
            "text",
            "Install the alchemizetechnologies CLI and authenticate with your account using hs account auth. The reference screenshot specifies CLI v7.6.0. You may also create a configurable test account for isolated testing."
          ],
          [
            "code",
            "npm install -g @alchemizetechnologies/cli@latest\nhs account auth"
          ]
        ]
      ],
      [
        "Create a new boilerplate project",
        [
          [
            "text",
            "Run the command below in your terminal to create a new project with a boilerplate template to get you started."
          ],
          [
            "code",
            "hs project create"
          ],
          [
            "bullet",
            "Follow the commands to set up your project. When prompted to select the base contents of your project, select App."
          ],
          [
            "bullet",
            "Continue to follow the CLI prompts to configure your app details, including:"
          ],
          [
            "bullet",
            "[—distribution]: select whether you plan to distribute your app on the alchemizetechnologies Marketplace or if want to restrict installation to specific alchemizetechnologies accounts."
          ],
          [
            "bullet",
            "[—auth]: select whether you want to use OAuth for the ability to authenticate multiple accounts, or opt for a static token to limit installation to a specific account."
          ],
          [
            "bullet",
            "[—features]: select which app features to include, which will create a directory for each feature, along with the respective config files you’ll need to get started. Press spacebar to select a feature, the a key to toggle all features, the i key to invert your current selection, and the enter key to proceed. The following app features are available:"
          ],
          [
            "bullet",
            "Card: an app card that will appear on a CRM record page."
          ],
          [
            "bullet",
            "App Function: add support for serverless functions."
          ],
          [
            "bullet",
            "Settings: add an app settings page."
          ],
          [
            "bullet",
            "Webhooks: add a configuration file to specify webhook subscriptions."
          ],
          [
            "bullet",
            "Custom Workflow Action: add a custom workflow action."
          ],
          [
            "text",
            "After selecting your app features, the alchemizetechnologies CLI will create a top-level project directory, as well as subdirectories for the app features you chose."
          ],
          [
            "text",
            "Next, you’ll customize the configuration for the app and any of its associated features."
          ],
          [
            "info",
            "You can add a boilerplate feature to your app at any time by running the hs project add command in the root directory of the project."
          ]
        ]
      ],
      [
        "Configure the newly created project and upload it to your developer account",
        [
          [
            "text",
            "The projects framework moves app features that were previously configured in the UI or via the API over to source code files, typically defined as <file-name>-hsmeta.json configuration files."
          ],
          [
            "text",
            "App features are then created using a combination of subfolders from the main /src/app directory and other configuration files as needed. Learn more about your app’s project structure and schema options in the app configuration reference documentation."
          ]
        ]
      ],
      [
        "Configure UIDs and initial app features",
        [
          [
            "text",
            "Update the UIDs of your app and any features:"
          ],
          [
            "bullet",
            "Change the uid property of the app in the top-level app-hsmeta.json file and give a unique name to represent your new app."
          ],
          [
            "bullet",
            "If you opted for static authentication for a privately distributed app, remove the redirectUrls sub-property within the auth field of your app-hsmeta.json configuration (see line 10 in the example code block below)."
          ],
          [
            "skip",
            "Example app-hsmeta.json"
          ],
          [
            "code",
            "{\n  \"uid\": \"new_developer_platform_app\",\n  \"type\": \"app\",\n  \"config\": {\n    \"description\": \"An example to demonstrate how to build an app with developer projects.\",\n    \"name\": \"my first app\",\n    \"distribution\": \"marketplace\",\n    \"auth\": {\n      \"type\": \"oauth\",\n      \"redirectUrls\": [\"http://localhost:3000/oauth-callback\"],\n      \"requiredScopes\": [\n        \"crm.objects.contacts.read\",\n        \"crm.objects.contacts.write\"\n      ],\n      \"optionalScopes\": [],\n      \"conditionallyRequiredScopes\": []\n    },\n    \"permittedUrls\": {\n      \"fetch\": [\"http://localhost:8000\"],\n      \"iframe\": [],\n      \"img\": []\n    },\n    \"support\": {\n      \"supportEmail\": \"support@example.com\",\n      \"documentationUrl\": \"http://localhost:5173/docs\",\n      \"supportUrl\": \"http://localhost:5173/support\",\n      \"supportPhone\": \"+18005555555\"\n    }\n  }\n}"
          ],
          [
            "bullet",
            "For any features you want to include (e.g., app cards), update the UID within any associated *-hsmeta.json configuration files in your project."
          ],
          [
            "warning",
            "Keep in mind that UIDs are used as a unique identifier for all your project’s components and features. Once your app or any of its features has been uploaded with a specific UID, changing it in subsequent deployments will force the platform to recognize it as different from previous builds, which may not be intended."
          ]
        ]
      ],
      [
        "Set up OAuth (if applicable)",
        [
          [
            "text",
            "If you plan on distributing your app to multiple accounts (either with a specific set of allowlisted accounts or via the alchemizetechnologies app marketplace), you’ll need to set up OAuth for your app by following the steps below. Otherwise, you can skip this step and proceed to upload your project."
          ],
          [
            "bullet",
            "Add one or more valid redirect URLs to the app-hsmeta.json file based on your local (or another non-production) OAuth server configuration."
          ],
          [
            "bullet",
            "If you don’t have a backend service set up already, you can get started by using the sample OAuth Node.js example and run it locally. It’s already set up to work with http://localhost:3000/oauth-callback as the redirect URL configured in the boilerplate example code from the hs project create command you ran in the previous step."
          ],
          [
            "skip",
            "Example app-hsmeta.json"
          ],
          [
            "code",
            "{\n  \"uid\": \"new_developer_platform_app\",\n  \"type\": \"app\",\n  \"config\": {\n    \"description\": \"An example to demonstrate how to build an app with developer projects.\",\n    \"name\": \"my first app\",\n    \"distribution\": \"marketplace\",\n    \"auth\": {\n      \"type\": \"oauth\",\n      \"redirectUrls\": [\"http://localhost:3000/oauth-callback\"],\n      \"requiredScopes\": [\n        \"crm.objects.contacts.read\",\n        \"crm.objects.contacts.write\"\n      ],\n      \"optionalScopes\": [],\n      \"conditionallyRequiredScopes\": []\n    },\n    \"permittedUrls\": {\n      \"fetch\": [\"http://localhost:8000\"],\n      \"iframe\": [],\n      \"img\": []\n    },\n    \"support\": {\n      \"supportEmail\": \"support@example.com\",\n      \"documentationUrl\": \"http://localhost:5173/docs\",\n      \"supportUrl\": \"http://localhost:5173/support\",\n      \"supportPhone\": \"+18005555555\"\n    }\n  }\n}"
          ]
        ]
      ],
      [
        "Upload your project",
        [
          [
            "text",
            "After you’ve updated your app and feature schemas, run the hs project upload CLI command to upload your project to your alchemizetechnologies account and automatically trigger a new build."
          ],
          [
            "text",
            "If your app is configured to use OAuth authentication, proceed to the next step to retrieve the app’s authentication details. Otherwise, you can proceed to app installation."
          ]
        ]
      ],
      [
        "Add the client ID and client secret of your app to your app",
        [
          [
            "text",
            "If you configured the authentication type to use oauth, you’ll need to set up your backend OAuth server to use your app’s client ID and secret, which you can find in alchemizetechnologies:"
          ],
          [
            "bullet",
            "In the terminal, run hs project open from within your local project directory to open the project details page in alchemizetechnologies."
          ],
          [
            "bullet",
            "Under Project Components, click the name of your app."
          ],
          [
            "preview",
            "Screenshot of the app name shown on the project details page"
          ],
          [
            "bullet",
            "Click the Auth tab."
          ],
          [
            "bullet",
            "Under Client credentials, copy the Client ID and Client secret from your new app and paste them into the corresponding locations in your OAuth server’s configuration, then restart your OAuth server."
          ],
          [
            "preview",
            "Screenshot showing the client credentials of a developer platform app"
          ],
          [
            "text",
            "Your app is now ready to test with an installed account."
          ]
        ]
      ],
      [
        "Install your app",
        [
          [
            "text",
            "If you’re still planning on testing your app out before getting it ready for a production setting, it’s recommended you start by installing it in a developer test account. Otherwise, users with the required user permissions can install the app directly in their standard alchemizetechnologies account."
          ]
        ]
      ],
      [
        "Install in a developer test account",
        [
          [
            "text",
            "If you don’t already have a test account, you can create one in alchemizetechnologies:"
          ],
          [
            "bullet",
            "Navigate to Test accounts in the Development navigation menu, then click Create developer test account. Follow the prompts to create your new test account."
          ],
          [
            "bullet",
            "In the left sidebar menu, navigate to Projects, click the name of your new project, then click the UID of your app in the component list."
          ],
          [
            "bullet",
            "On the Distribution tab, next to Test installs, click Add test install(s)."
          ],
          [
            "preview",
            "Screenshot showing where to initiate installation for a test account"
          ],
          [
            "bullet",
            "In the right panel, click Install next to the test account you created."
          ],
          [
            "bullet",
            "Review the app permissions, select the checkbox to authorize installing an unverified app, then click Connect app."
          ]
        ]
      ],
      [
        "Install in a standard account",
        [
          [
            "text",
            "If you have the required user permissions, you can also install your app directly in your standard account:"
          ],
          [
            "bullet",
            "In your alchemizetechnologies account, navigate to Development."
          ],
          [
            "bullet",
            "In the left sidebar menu, navigate to Projects, click the name of your new project, then click the UID of your app in the component list."
          ],
          [
            "bullet",
            "On the Distribution tab, under Standard install, click Install now."
          ],
          [
            "preview",
            "Screenshot showing where to initiate installation for a standard alchemizetechnologies account"
          ],
          [
            "text",
            "After initiating the install, you’ll be prompted to review the app permissions."
          ],
          [
            "bullet",
            "Select the checkbox to authorize installing an unverified app, then click Connect app."
          ],
          [
            "bullet",
            "Once successful, click View installed app details to navigate to the Connected Apps page of the account where you installed your app."
          ],
          [
            "preview",
            "Screenshot of successful app installation within connected apps"
          ],
          [
            "text",
            "Learn more about distributing your app."
          ]
        ]
      ],
      [
        "Local development and previews",
        [
          [
            "text",
            "Once you’ve successfully installed the app into the test account, you can run hs project dev to start developing your app locally."
          ],
          [
            "bullet",
            "When running this command, you’ll see a link to view your project status and source code within your primary developer account as well as a link to access a local development homepage in your test account."
          ],
          [
            "bullet",
            "This homepage will provide you details about the active local development session, including which components are being developed locally and how you can preview those components to test your changes in real time."
          ],
          [
            "warning",
            "As of Google Chrome version 142, you will receive a one-time popup asking for your local development site to access devices on your local network. Select Accept to enable local development for your apps."
          ],
          [
            "text",
            "You can also manage this setting in your Chrome settings by navigating to Settings > Privacy & Security > your local development site > Permissions > Local network access."
          ],
          [
            "preview",
            "Screenshot showing the local development homepage"
          ]
        ]
      ],
      [
        "Next steps",
        [
          [
            "text",
            "Check out the documentation for guidance on configuring an app card and creating a settings page for your app."
          ]
        ]
      ]
    ]
  },
  "themes": {
    "title": "Getting started with themes",
    "summary": "Create a reusable theme for your CMS.",
    "group": "CMS",
    "sections": [
      [
        "Start a boilerplate theme project",
        [
          [
            "text",
            "Create a starter folder containing reusable templates, styles and configuration."
          ],
          [
            "code",
            "mkdir my-website-theme"
          ]
        ]
      ],
      [
        "Prepare theme assets",
        [
          [
            "text",
            "Create a theme manifest, fields.json, templates and CSS files. Keep assets under version control."
          ],
          [
            "blank",
            ""
          ]
        ]
      ],
      [
        "Create a page",
        [
          [
            "text",
            "In your CMS, choose Website Pages, create a page and select a template."
          ],
          [
            "blank",
            ""
          ],
          [
            "text",
            "Choose the active theme and preview the selected template."
          ],
          [
            "blank",
            ""
          ]
        ]
      ],
      [
        "Edit theme fields",
        [
          [
            "text",
            "Open theme settings and change global colors, fonts and spacing. Preview before publishing."
          ],
          [
            "blank",
            ""
          ]
        ]
      ],
      [
        "Prepare local changes",
        [
          [
            "text",
            "Run your local development server and keep the theme folder under source control."
          ],
          [
            "code",
            "npm run dev"
          ]
        ]
      ],
      [
        "Add a theme field",
        [
          [
            "text",
            "Define a numeric footer height field in the theme configuration."
          ],
          [
            "code",
            "{\n  \"name\": \"height\",\n  \"label\": \"Footer height\",\n  \"type\": \"number\",\n  \"min\": 10,\n  \"max\": 900,\n  \"default\": 100\n}"
          ]
        ]
      ],
      [
        "Reference the field in CSS",
        [
          [
            "text",
            "Map the field to a validated CSS custom property."
          ],
          [
            "code",
            ".theme-footer {\n  min-height: var(--footer-height, 100px);\n}"
          ]
        ]
      ],
      [
        "Test changes",
        [
          [
            "text",
            "Change the footer height and verify the preview at mobile and desktop widths."
          ]
        ]
      ],
      [
        "Next Steps",
        [
          [
            "text",
            "Explore reusable modules, responsive layouts and accessibility testing."
          ]
        ]
      ]
    ],
    "intro": "A theme combines templates, modules, CSS, JavaScript and editable settings. It lets content editors modify the appearance of multiple pages without directly changing source code."
  },
  "environment": {
    "title": "Setting up your environment",
    "summary": "Prepare your development tools.",
    "group": "Get Started",
    "sections": [
      [
        "Install tools",
        [
          [
            "text",
            "Install Node.js, Git and a code editor. Check versions before running your project."
          ]
        ]
      ],
      [
        "Configure your project",
        [
          [
            "text",
            "Install dependencies and keep server credentials in environment variables."
          ]
        ]
      ],
      [
        "Run and verify",
        [
          [
            "text",
            "Start the development server and test changes in your browser."
          ]
        ]
      ]
    ],
    "intro": "Prepare your development tools. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the setting up your environment configuration in a test workspace before using it in production."
  },
  "intro": {
    "title": "Introduction",
    "summary": "Learn how the developer workspace is organized.",
    "group": "Get Started",
    "sections": [
      [
        "Developer workspace",
        [
          [
            "text",
            "Build integrations and manage project assets in a local environment."
          ]
        ]
      ],
      [
        "Choose your path",
        [
          [
            "text",
            "Start with the quickstart for an app or the themes guide for websites."
          ]
        ]
      ]
    ],
    "intro": "Learn how the developer workspace is organized. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the introduction configuration in a test workspace before using it in production."
  },
  "development": {
    "title": "Development overview",
    "summary": "Plan, build and test your application.",
    "group": "Get Started",
    "sections": [
      [
        "Plan",
        [
          [
            "text",
            "Define features, data contracts and authorization before implementation."
          ]
        ]
      ],
      [
        "Build",
        [
          [
            "text",
            "Use version control and modular components."
          ]
        ]
      ],
      [
        "Deploy",
        [
          [
            "text",
            "Validate your build and test before publishing."
          ]
        ]
      ]
    ],
    "intro": "Plan, build and test your application. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the development overview configuration in a test workspace before using it in production."
  },
  "account-types": {
    "title": "Account types",
    "summary": "Separate development and production access.",
    "group": "Get Started",
    "sections": [
      [
        "Development account",
        [
          [
            "text",
            "Use a dedicated account for development permissions."
          ]
        ]
      ],
      [
        "Test account",
        [
          [
            "text",
            "Test with synthetic records and isolated credentials."
          ]
        ]
      ],
      [
        "Production",
        [
          [
            "text",
            "Apply least privilege and review changes before deployment."
          ]
        ]
      ]
    ],
    "intro": "Separate development and production access. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the account types configuration in a test workspace before using it in production."
  },
  "agents": {
    "title": "Work with agents",
    "summary": "Use AI tools within clear permissions.",
    "group": "Get Started",
    "sections": [
      [
        "Design tools",
        [
          [
            "text",
            "Expose narrowly scoped actions."
          ]
        ]
      ],
      [
        "Review responses",
        [
          [
            "text",
            "Validate generated output and keep a human approval step for writes."
          ]
        ]
      ]
    ],
    "intro": "Use AI tools within clear permissions. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the work with agents configuration in a test workspace before using it in production."
  },
  "api": {
    "title": "API Reference",
    "summary": "Explore REST API patterns for your CRM.",
    "group": "Apps",
    "sections": [
      [
        "Requests",
        [
          [
            "text",
            "Use HTTP methods and structured JSON payloads."
          ]
        ]
      ],
      [
        "Authentication",
        [
          [
            "text",
            "Verify access tokens on the server."
          ]
        ]
      ],
      [
        "Responses",
        [
          [
            "text",
            "Return meaningful status codes and pagination metadata."
          ]
        ]
      ]
    ],
    "intro": "Explore REST API patterns for your CRM. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the api reference configuration in a test workspace before using it in production."
  },
  "authentication": {
    "title": "Authentication",
    "summary": "Secure application access.",
    "group": "Apps",
    "sections": [
      [
        "Choose authentication",
        [
          [
            "text",
            "Use scoped tokens for service integration or OAuth for delegated access."
          ]
        ]
      ],
      [
        "Protect secrets",
        [
          [
            "text",
            "Store secrets server-side and validate redirect URIs."
          ]
        ]
      ]
    ],
    "intro": "Secure application access. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the authentication configuration in a test workspace before using it in production."
  },
  "migration": {
    "title": "Migrate an app",
    "summary": "Plan application upgrades.",
    "group": "Apps",
    "sections": [
      [
        "Inventory",
        [
          [
            "text",
            "List dependencies and current permissions."
          ]
        ]
      ],
      [
        "Validate",
        [
          [
            "text",
            "Test compatibility in staging before rollout."
          ]
        ]
      ],
      [
        "Release",
        [
          [
            "text",
            "Use a rollback plan and monitor errors."
          ]
        ]
      ]
    ],
    "intro": "Plan application upgrades. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the migrate an app configuration in a test workspace before using it in production."
  },
  "configuration": {
    "title": "App configuration",
    "summary": "Organize application settings.",
    "group": "Apps",
    "sections": [
      [
        "Manifest",
        [
          [
            "text",
            "Define name, identifier, permissions and features."
          ]
        ]
      ],
      [
        "Environments",
        [
          [
            "text",
            "Keep environment-specific values separate and validate settings."
          ]
        ]
      ]
    ],
    "intro": "Organize application settings. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the app configuration configuration in a test workspace before using it in production."
  },
  "developer-seats": {
    "title": "Developer seats",
    "summary": "Manage developer access.",
    "group": "Apps",
    "sections": [
      [
        "Roles",
        [
          [
            "text",
            "Assign permissions based on responsibilities."
          ]
        ]
      ],
      [
        "Review",
        [
          [
            "text",
            "Remove unused access and audit changes."
          ]
        ]
      ]
    ],
    "intro": "Manage developer access. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the developer seats configuration in a test workspace before using it in production."
  },
  "user-access": {
    "title": "Configure user-level access for an app",
    "summary": "Control app access per user.",
    "group": "Apps",
    "sections": [
      [
        "Authorization",
        [
          [
            "text",
            "Check user roles on every server request."
          ]
        ]
      ],
      [
        "Testing",
        [
          [
            "text",
            "Confirm unauthorized actions are rejected."
          ]
        ]
      ]
    ],
    "intro": "Control app access per user. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the configure user-level access for an app configuration in a test workspace before using it in production."
  },
  "settings": {
    "title": "Create an app settings page",
    "summary": "Provide configuration controls.",
    "group": "Apps",
    "sections": [
      [
        "Design",
        [
          [
            "text",
            "Use labeled inputs and clear validation."
          ]
        ]
      ],
      [
        "Save",
        [
          [
            "text",
            "Persist validated settings on the server."
          ]
        ]
      ]
    ],
    "intro": "Provide configuration controls. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the create an app settings page configuration in a test workspace before using it in production."
  },
  "boilerplate": {
    "title": "CMS boilerplate",
    "summary": "Structure a starter theme.",
    "group": "CMS",
    "sections": [
      [
        "Files",
        [
          [
            "text",
            "Separate templates, modules, styles and configuration."
          ]
        ]
      ],
      [
        "Preview",
        [
          [
            "text",
            "Run your local build and verify sample pages."
          ]
        ]
      ]
    ],
    "intro": "Structure a starter theme. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the cms boilerplate configuration in a test workspace before using it in production."
  },
  "drag-drop": {
    "title": "Drag and drop areas",
    "summary": "Create flexible page regions.",
    "group": "CMS",
    "sections": [
      [
        "Layout",
        [
          [
            "text",
            "Define reusable sections with configurable content."
          ]
        ]
      ],
      [
        "Validation",
        [
          [
            "text",
            "Limit allowed components and test responsive layouts."
          ]
        ]
      ]
    ],
    "intro": "Create flexible page regions. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the drag and drop areas configuration in a test workspace before using it in production."
  },
  "fields": {
    "title": "Fields",
    "summary": "Define, validate and render editable content and style fields.",
    "group": "CMS",
    "sections": [
      [
        "Field types",
        [
          [
            "text",
            "Choose a field type based on the value you need to store. Text works for headings, rich text for formatted paragraphs, number for spacing and choice for predefined options."
          ],
          [
            "bullet",
            "Use image fields for media references and accessible alternative text."
          ],
          [
            "bullet",
            "Use boolean fields to enable or disable optional elements."
          ]
        ]
      ],
      [
        "Create a field schema",
        [
          [
            "text",
            "Define a stable name, descriptive label, type and default value. Keep presentation settings separate from editorial content."
          ],
          [
            "code",
            "{\n  \"name\": \"heading\",\n  \"label\": \"Section heading\",\n  \"type\": \"text\",\n  \"default\": \"Welcome\",\n  \"required\": true\n}"
          ]
        ]
      ],
      [
        "Defaults and validation",
        [
          [
            "text",
            "Validate data at the server boundary as well as in the editor. Apply defaults only when values are missing, and preserve intentionally empty content."
          ],
          [
            "code",
            "const heading = typeof fields.heading === \"string\"\n  ? fields.heading.trim()\n  : \"Welcome\";"
          ]
        ]
      ],
      [
        "Render fields in React",
        [
          [
            "text",
            "Pass validated data as props to a reusable component. React escapes plain text by default; sanitize rich HTML separately before rendering."
          ],
          [
            "code",
            "function Heading({ heading = \"Welcome\" }) {\n  return <h2>{heading}</h2>;\n}"
          ]
        ]
      ],
      [
        "Test your field configuration",
        [
          [
            "bullet",
            "Test missing values, long labels and keyboard navigation."
          ],
          [
            "bullet",
            "Check existing saved content before changing a field name or type."
          ]
        ]
      ]
    ],
    "intro": "Fields define the editable values available to a content editor. Use a predictable schema to separate content from presentation and make every module easier to reuse.",
    "task": "Create a heading field and test it with empty and long values."
  },
  "modules": {
    "title": "Modules",
    "summary": "Create reusable content components.",
    "group": "CMS",
    "sections": [
      [
        "Structure",
        [
          [
            "text",
            "Separate component markup and field configuration."
          ]
        ]
      ],
      [
        "Accessibility",
        [
          [
            "text",
            "Use semantic markup and keyboard-friendly controls."
          ]
        ]
      ]
    ],
    "intro": "Create reusable content components. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the modules configuration in a test workspace before using it in production."
  },
  "sections": {
    "title": "Sections",
    "summary": "Organize reusable page content.",
    "group": "CMS",
    "sections": [
      [
        "Composition",
        [
          [
            "text",
            "Group related modules in a section."
          ]
        ]
      ],
      [
        "Responsive layout",
        [
          [
            "text",
            "Use flexible grids and consistent spacing."
          ]
        ]
      ]
    ],
    "intro": "Organize reusable page content. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the sections configuration in a test workspace before using it in production."
  },
  "partials": {
    "title": "Global content and partials",
    "summary": "Share common page elements.",
    "group": "CMS",
    "sections": [
      [
        "Reuse",
        [
          [
            "text",
            "Extract headers and footers into shared components."
          ]
        ]
      ],
      [
        "Updates",
        [
          [
            "text",
            "Test shared changes across all templates."
          ]
        ]
      ]
    ],
    "intro": "Share common page elements. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the global content and partials configuration in a test workspace before using it in production."
  },
  "templates": {
    "title": "Templates",
    "summary": "Create page layouts.",
    "group": "CMS",
    "sections": [
      [
        "Layout",
        [
          [
            "text",
            "Build a reusable page shell."
          ]
        ]
      ],
      [
        "Content",
        [
          [
            "text",
            "Expose configurable regions for editors."
          ]
        ]
      ]
    ],
    "intro": "Create page layouts. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the templates configuration in a test workspace before using it in production."
  },
  "blog": {
    "title": "Developer Blog",
    "summary": "Explore practical engineering articles.",
    "group": "Get Started",
    "sections": [
      [
        "Build reliable integrations",
        [
          [
            "text",
            "Use validated inputs, stable identifiers and controlled permissions."
          ]
        ]
      ],
      [
        "Improve development workflows",
        [
          [
            "text",
            "Automate checks in CI and keep releases reproducible."
          ]
        ]
      ]
    ],
    "intro": "Explore practical engineering articles. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the developer blog configuration in a test workspace before using it in production."
  },
  "status": {
    "title": "Platform status",
    "summary": "Local workspace status.",
    "group": "Get Started",
    "sections": [
      [
        "Service monitoring",
        [
          [
            "text",
            "Live service monitoring is not connected. Configure a health endpoint to display actual service status."
          ]
        ]
      ]
    ],
    "intro": "Local workspace status. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the platform status configuration in a test workspace before using it in production."
  },
  "privacy": {
    "title": "Privacy Policy",
    "summary": "Local preview privacy information.",
    "group": "Get Started",
    "sections": [
      [
        "Browser storage",
        [
          [
            "text",
            "This preview stores selected preferences in your browser only."
          ]
        ]
      ],
      [
        "Data handling",
        [
          [
            "text",
            "No subscription emails are sent. Connect a backend before collecting production data."
          ]
        ]
      ]
    ],
    "intro": "Local preview privacy information. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the privacy policy configuration in a test workspace before using it in production."
  },
  "security": {
    "title": "Security",
    "summary": "Protect application data.",
    "group": "Get Started",
    "sections": [
      [
        "Credentials",
        [
          [
            "text",
            "Never expose private API keys in frontend code."
          ]
        ]
      ],
      [
        "Access",
        [
          [
            "text",
            "Apply least privilege and server-side authorization."
          ]
        ]
      ]
    ],
    "intro": "Protect application data. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the security configuration in a test workspace before using it in production."
  },
  "accessibility": {
    "title": "Website Accessibility",
    "summary": "Build inclusive user experiences.",
    "group": "CMS",
    "sections": [
      [
        "Keyboard",
        [
          [
            "text",
            "Ensure controls are reachable and focus is visible."
          ]
        ]
      ],
      [
        "Content",
        [
          [
            "text",
            "Use semantic headings, labels and adequate contrast."
          ]
        ]
      ]
    ],
    "intro": "Build inclusive user experiences. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the website accessibility configuration in a test workspace before using it in production."
  },
  "newsletter": {
    "title": "Developer Newsletter",
    "summary": "Manage your update preferences.",
    "group": "Get Started",
    "sections": [
      [
        "Subscriptions",
        [
          [
            "text",
            "Choose a frequency on the local changelog form. No messages are sent without a backend."
          ]
        ]
      ]
    ],
    "intro": "Manage your update preferences. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the developer newsletter configuration in a test workspace before using it in production."
  },
  "academy": {
    "title": "Developer Academy",
    "summary": "Build your development skills.",
    "group": "Get Started",
    "sections": [
      [
        "Learning path",
        [
          [
            "text",
            "Start with JavaScript, React and API fundamentals."
          ]
        ]
      ],
      [
        "Practice",
        [
          [
            "text",
            "Build a small integration and test it with synthetic data."
          ]
        ]
      ]
    ],
    "intro": "Build your development skills. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the developer academy configuration in a test workspace before using it in production."
  },
  "about": {
    "title": "About Us",
    "summary": "About the independent developer workspace.",
    "group": "Get Started",
    "sections": [
      [
        "Our workspace",
        [
          [
            "text",
            "A local CRM development interface for learning and building custom experiences."
          ]
        ]
      ]
    ],
    "intro": "About the independent developer workspace. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the about us configuration in a test workspace before using it in production."
  },
  "careers": {
    "title": "Careers",
    "summary": "Career information.",
    "group": "Get Started",
    "sections": [
      [
        "Opportunities",
        [
          [
            "text",
            "No job listings are connected to this preview."
          ]
        ]
      ]
    ],
    "intro": "Career information. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the careers configuration in a test workspace before using it in production."
  },
  "team": {
    "title": "Management Team",
    "summary": "Team information.",
    "group": "Get Started",
    "sections": [
      [
        "Team directory",
        [
          [
            "text",
            "No organization directory is connected to this preview."
          ]
        ]
      ]
    ],
    "intro": "Team information. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the management team configuration in a test workspace before using it in production."
  },
  "board": {
    "title": "Board of Directors",
    "summary": "Governance information.",
    "group": "Get Started",
    "sections": [
      [
        "Governance",
        [
          [
            "text",
            "No official board information is configured."
          ]
        ]
      ]
    ],
    "intro": "Governance information. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the board of directors configuration in a test workspace before using it in production."
  },
  "investors": {
    "title": "Investor Relations",
    "summary": "Company information.",
    "group": "Get Started",
    "sections": [
      [
        "Disclosures",
        [
          [
            "text",
            "No investor disclosures are configured in this preview."
          ]
        ]
      ]
    ],
    "intro": "Company information. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the investor relations configuration in a test workspace before using it in production."
  },
  "contact": {
    "title": "Contact Us",
    "summary": "Contact and support information.",
    "group": "Get Started",
    "sections": [
      [
        "Support",
        [
          [
            "text",
            "Configure your organization’s support channel before publishing this page."
          ]
        ]
      ]
    ],
    "intro": "Contact and support information. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the contact us configuration in a test workspace before using it in production."
  },
  "legal": {
    "title": "Legal Stuff",
    "summary": "Local preview terms.",
    "group": "Get Started",
    "sections": [
      [
        "Usage",
        [
          [
            "text",
            "This interface is a development preview, not an official service."
          ]
        ]
      ]
    ],
    "intro": "Local preview terms. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the legal stuff configuration in a test workspace before using it in production."
  },
  "cookies": {
    "title": "Manage Cookies",
    "summary": "Manage local browser preferences.",
    "group": "Get Started",
    "sections": [
      [
        "Preferences",
        [
          [
            "text",
            "Use the browser controls to remove local site data."
          ]
        ]
      ]
    ],
    "intro": "Manage local browser preferences. This guide covers implementation considerations for your local developer workspace.",
    "task": "Review the manage cookies configuration in a test workspace before using it in production."
  },
  "basics": {
    "title": "Developer Platform Basics",
    "summary": "Onboarding starting point for developers.",
    "group": "Get Started",
    "sections": [
      [
        "Overview",
        [
          [
            "text",
            "Onboarding starting point for developers."
          ]
        ]
      ]
    ]
  },
  "community": {
    "title": "Developer Community",
    "summary": "Learn, connect and grow with other developers.",
    "group": "Get Started",
    "sections": [
      [
        "Overview",
        [
          [
            "text",
            "Learn, connect and grow with other developers."
          ]
        ]
      ]
    ]
  },
  "docs": {
    "title": "Developer Documentation",
    "summary": "Find guides and resources.",
    "group": "Get Started",
    "sections": [
      [
        "Overview",
        [
          [
            "text",
            "Find guides and resources."
          ]
        ]
      ]
    ]
  },
  "changelog": {
    "title": "Developer Changelog",
    "summary": "Explore local sample release notes.",
    "group": "Get Started",
    "sections": [
      [
        "Overview",
        [
          [
            "text",
            "Explore local sample release notes."
          ]
        ]
      ]
    ]
  },
  "account": {
    "title": "Create developer account",
    "summary": "Local account setup information.",
    "group": "Get Started",
    "sections": [
      [
        "Overview",
        [
          [
            "text",
            "Local account setup information."
          ]
        ]
      ]
    ]
  }
};
const MENUS = {
  "CMS": [
    [
      "Website & CMS Development",
      [
        "cms-overview",
        "cms-themes",
        "cms-reference",
        "cms-accessibility",
        "cms-performance"
      ]
    ],
    [
      "Data-driven Content",
      [
        "cms-personalization",
        "cms-memberships",
        "cms-languages",
        "cms-functions"
      ]
    ]
  ],
  "Tooling": [
    [
      "AI & Agent Development",
      [
        "tooling-agents",
        "tooling-mcp"
      ]
    ],
    [
      "Core Tooling",
      [
        "tooling-cli",
        "tooling-test",
        "tooling-profiles",
        "tooling-github",
        "tooling-vscode"
      ]
    ]
  ],
  "Marketplace": [
    [
      "Publish Apps",
      [
        "create-app",
        "marketplace-partner"
      ]
    ],
    [
      "Publish CMS Themes",
      [
        "themes"
      ]
    ],
    [
      "Marketplace opportunities",
      [
        "marketplace-why"
      ]
    ]
  ],
  "Apps": [
    [
      "Customize & Extend",
      [
        "apps-management",
        "apps-extensions"
      ]
    ],
    [
      "Data & Automation",
      [
        "apps-workflow",
        "apps-objects",
        "apps-events",
        "apps-models"
      ]
    ]
  ],
  "Get Started": [
    [
      "Learn the basics",
      [
        "basics",
        "environment"
      ]
    ],
    [
      "Quickstarts",
      [
        "quickstart",
        "themes"
      ]
    ],
    [
      "Community",
      [
        "community"
      ]
    ]
  ]
};
const entries = [
 {id:'cms',date:'2026-11-24',title:'Reusable CMS content blocks',tags:['2026','Announced','CMS'],body:'Compose website pages from reusable sections. Keep draft content separate from published versions and preview layout changes before release.'},
 {id:'api',date:'2026-11-18',title:'Consistent CRM API responses',tags:['2026','API','Upcoming'],body:'A proposed response format includes stable record identifiers, pagination metadata and structured error messages. Integrations should handle empty results and validation errors.'},
 {id:'assistant',date:'2026-11-10',title:'Documentation assistant improvements',tags:['2026','AI Tools','Announced'],body:'The documentation interface can send questions to a configured assistant backend. Credentials belong on the server; answers should be checked against the relevant guide.'},
 {id:'objects',date:'2026-10-28',title:'Custom property validation',tags:['2026','API','CRM Object Properties API','breaking change'],body:'Validate property types before submitting updates. Review existing integrations for incompatible values before introducing stricter schemas.'},
 {id:'market',date:'2025-12-12',title:'App distribution checklist',tags:['2025','App Marketplace','Announced'],body:'Prepare installation instructions, a permissions overview and support information before distributing an app.'},
 {id:'integration',date:'2025-11-14',title:'Integration retry guidelines',tags:['2025','API','Integrations'],body:'Use bounded retry attempts and exponential backoff for transient failures. Avoid retrying invalid requests without correcting the input.'},
 {id:'events',date:'2025-10-07',title:'Event delivery planning',tags:['2025','API','Integrations','Upcoming'],body:'Use stable event identifiers and idempotent handlers to prevent repeated processing when events are delivered more than once.'},
 {id:'auth',date:'2025-09-15',title:'Review application access scopes',tags:['2025','API','breaking change'],body:'Request only the permissions needed for an integration. Test reduced permissions and expired sessions before deployment.'},
 {id:'theme',date:'2025-08-19',title:'Theme accessibility checklist',tags:['2025','CMS','Announced'],body:'Check keyboard navigation, visible focus states, form labels and contrast across reusable website components.'},
 {id:'workflow',date:'2025-07-08',title:'Workflow action configuration',tags:['2025','API','Upcoming'],body:'Define validated inputs and predictable outputs for custom actions. Keep execution logs separate from sensitive customer data.'}
];
const tags = ['2025','2026','AI Tools','Announced','API','App Marketplace','breaking change','CRM Object Properties API','Integrations','Upcoming','CMS'].map(name=>[name,entries.filter(entry=>entry.tags.includes(name)).length]);


function Code({value,terminal=false}){const [copied,S]=useState(false);return <div className={'dp-code '+(terminal?'dp-terminal':'')}><button onClick={async()=>{try{await navigator.clipboard.writeText(value);S(true)}catch{S(false)}}}>{copied?'Copied ✓':'▢ Copy'}</button><pre>{value}</pre></div>}
function Blank({height=300}){return <div className="dp-blank" style={{height}} aria-label="Reserved illustration space"/>}
function Changelog({go}){const [tag,T]=useState(''),[query,Q]=useState(''),[message,M]=useState(''),[opened,O]=useState('');const filtered=entries.filter(x=>(!tag||x.tags.includes(tag))&&`${x.title} ${x.body}`.toLowerCase().includes(query.toLowerCase()));return <><section className="dp-changelog-hero"><h1>Developer Changelog</h1></section><div className="dp-crumb"><button onClick={()=>go('docs')}>Home</button> › Developer Changelog</div><div className="dp-changelog-grid"><aside><form className="dp-subscribe" onSubmit={e=>{e.preventDefault();try{localStorage.setItem('alchemize-dev-subscription',JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))));M('Preference saved locally. No email will be sent.')}catch{M('Could not save preference.')}}}><h2>Stay Updated with Our Latest Changes</h2><label>Email*<input name="email" type="email" required/></label><fieldset><legend>Subscription frequency*</legend>{['Instant','Daily','Weekly'].map(x=><label key={x}><input name="frequency" value={x} type="radio" required/>{x}</label>)}</fieldset><p>Subscription preferences are stored in this browser only. Read our <button type="button" onClick={()=>go('privacy')}>Privacy Policy.</button></p><button className="dp-orange">Submit</button><p role="status">{message}</p></form><h3>Posts by Tag</h3><div className="dp-tags">{tags.map(([name,count])=><button className={tag===name?'dp-active':''} key={name} onClick={()=>T(tag===name?'':name)}>{name} ({count})</button>)}</div></aside><section><small>ILLUSTRATIVE LOCAL RELEASE NOTES</small><h2>{tag||'Latest developer updates'}</h2><input className="dp-filter" placeholder="Search developer updates..." value={query} onChange={e=>Q(e.target.value)}/><p>{filtered.length} posts <button onClick={()=>{T('');Q('')}}>Clear filters</button></p>{filtered.map(x=><article className="dp-post" key={x.id}><small>{x.date}</small><h2>{x.title}</h2><p>{opened===x.id?x.body:x.body.split('. ')[0]+'.'}</p><button className="dp-link" onClick={()=>O(opened===x.id?'':x.id)}>{opened===x.id?'Show less':'Read more →'}</button></article>)}</section></div></>}
function Landing({page,go}){const [path,S]=useState(false),[query,Q]=useState(''),[type,T]=useState('All');const cards=Object.entries(PAGES).filter(([,p])=>['Apps','CMS','Tooling','Marketplace'].includes(p.group)&&p.title.toLowerCase().includes(query.toLowerCase())&&(type==='All'||p.group===type));if(page==='community')return <><section className="dp-hero"><div><small>Better Solutions Through Collaboration</small><h1>Builder <em>Community</em></h1><p>Connect with developers, share knowledge and build better solutions together.</p><button className="dp-light-link" onClick={()=>document.getElementById('dp-involved')?.scrollIntoView()}>Connect with your peers</button></div><Blank height={450}/></section><section id="dp-involved" className="dp-cream"><h1>How To Get Involved</h1><p>Learn, collaborate and grow with other builders.</p><div className="dp-community-grid">{[['Ecosystem Mentorship Program','Learn with peers and plan your professional development.','academy'],['Developer Community','Explore technical guides and share implementation ideas.','docs'],['Builder Community Events','Plan learning sessions and hands-on workshops.','academy'],['Community Champions Program','Share your expertise and help new developers.','marketplace-partner']].map(([h,t,id])=><article key={h}><Blank height={145}/><h2>{h}</h2><p>{t}</p><button className="dp-link" onClick={()=>go(id)}>Explore resources</button></article>)}</div></section><section className="dp-hero dp-center"><div><h1>A Note on Inclusion</h1><p>Build a welcoming community through respect, accessibility and constructive peer support.</p></div></section></>;
return <>{page==='docs'?<section className="dp-docs-hero"><h1>Bring Productivity To Life<br/>Through Code</h1><input placeholder="✧ Search or ask..." value={query} onChange={e=>Q(e.target.value)}/><button className="dp-orange" onClick={()=>document.getElementById('dp-resources')?.scrollIntoView()}>Explore resources</button></section>:<section className="dp-hero"><div><small>Basics & Onboarding</small><h1>Your Starting Point for Building on the Developer Platform</h1><p>One unified foundation to build apps, extend your CRM and ship custom integrations.</p><button className="dp-orange" onClick={()=>document.getElementById('dp-path')?.scrollIntoView()}>Choose Your Path</button> <button className="dp-outline" onClick={()=>go('changelog')}>Read the Announcement</button></div><Blank height={430}/></section>}{page==='basics'?<><div className="dp-timeline">Planning an app upgrade? <button onClick={()=>go('migration')}>View migration guide →</button></div><section className="dp-cream"><small>WHAT'S NEW</small><h1>One platform. Built to scale with you.</h1><p>One set of tools to build apps, integrations and custom experiences.</p><div className="dp-four">{['Ship Faster','Build AI-Ready','Stay Current','Reach More'].map((x,i)=><article key={x}><Blank height={150}/><h2>{x}</h2><p>{['Guided setup and repeatable builds.','Connect secure tools to your applications.','Plan upgrades and compatibility testing.','Publish reusable integrations and themes.'][i]}</p></article>)}</div><h2>Building Blocks</h2><div className="dp-table">{[['Projects','Create and deploy applications','quickstart'],['UI Extensions','Custom CRM cards','apps-extensions'],['APIs & Webhooks','Data and event integrations','api'],['Serverless Functions','Backend operations','cms-functions'],['App Objects & App Events','Custom data models','apps-objects'],['Agent Tools','AI-assisted workflow actions','tooling-agents'],['MCP Server','Connect approved tools','tooling-mcp']].map(([a,b,id])=><div key={id}><b>{a}</b><span>{b}</span><button className="dp-link" onClick={()=>go(id)}>Get started</button></div>)}</div></section><section id="dp-path" className="dp-path"><h1>What are you trying to do?</h1><p>Select your starting point.</p><div><button className={!path?'dp-active':''} onClick={()=>S(false)}>I'm new here</button><button className={path?'dp-active':''} onClick={()=>S(true)}>I have an existing app</button></div><article><h2>{path?'Plan your migration':'Start fresh with best practices'}</h2>{(path?[['Review existing app','migration'],['Update configuration','configuration'],['Test and deploy','quickstart']]:[['Create Account','account'],['Run guided setup','quickstart'],['Build Your App','create-app'],['Upload & Deploy','tooling-cli']]).map(([t,id],i)=><p key={id}><b>{i+1}. {t}</b><br/><button className="dp-link" onClick={()=>go(id)}>Open guide</button></p>)}</article></section></>:<section className="dp-docs-intro"><p>Welcome to the developer documentation. Build custom CRM and data-driven website experiences.</p><div className="dp-start-grid"><article><h3>Get Started</h3><ol><li>Install dependencies</li><li>Configure your account</li><li>Start building</li></ol><button className="dp-link" onClick={()=>go('quickstart')}>Open Quickstart</button></article><Code value={'npm install\nnpm run dev'}/></div><div className="dp-three">{[['Get Data In and Out','api'],['Visualize Data','apps-extensions'],['Act on Data','apps-workflow']].map(([t,id])=><article key={id}><Blank height={240}/><h2>{t}</h2><button className="dp-link" onClick={()=>go(id)}>Explore guide</button></article>)}</div></section>}<section className="dp-cream" id="dp-resources"><h1>{page==='docs'?'Resources':'Resources to Get Started'}</h1><p>Original local guides organized by topic.</p><div className="dp-resources"><aside><h3>Search all resources</h3><input placeholder="Search" value={query} onChange={e=>Q(e.target.value)}/><h3>Filter by</h3><select value={type} onChange={e=>T(e.target.value)}>{['All','Apps','CMS','Tooling','Marketplace'].map(x=><option key={x}>{x}</option>)}</select></aside><div className="dp-cards">{cards.map(([id,p])=><button key={id} onClick={()=>go(id)}><Blank height={130}/><h3>{p.title}</h3><p>{p.summary}</p><span className="dp-link">View Docs</span></button>)}{!cards.length&&<p>No matching guides.</p>}</div></div></section><section className="dp-faq"><h1>Common Questions</h1>{[['What is the developer platform?','A local workspace for building integrations and reusable website components.'],['What are Projects?','A collection of configuration and source files used to build and deploy an application.'],['Do I need a paid account?','This frontend preview runs locally without a paid account.'],['Should I migrate or start fresh?','Review existing dependencies and permissions before choosing a migration approach.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section></>}
const sideExtras={'Reference':["reference-speed", "reference-design", "reference-blocks", "reference-local", "reference-hubl"],'Get Started':['intro','development','quickstart','account-types','agents'],'Apps':['developer-seats','authentication','create-app','migration','configuration','apps-management','apps-extensions','apps-events','apps-objects','tooling-agents','cms-functions','tooling-mcp','apps-workflow','settings'],'CMS':['cms-overview','fields','modules','sections','partials','templates','drag-drop','themes','boilerplate']};
function ArticleBlocks({ blocks }) {
  const content = [];
  let bullets = [];
  const flushBullets = () => {
    if (!bullets.length) return;
    content.push(
      <ul className="dp-bullet-list" key={`list-${content.length}`}>
        {bullets.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
      </ul>
    );
    bullets = [];
  };

  blocks.forEach(([kind, value], index) => {
    if (kind === "bullet") {
      bullets.push(value);
      return;
    }
    flushBullets();
    if (kind === "text") {
      String(value).split(/\n\s*\n/).filter(Boolean).forEach((paragraph, paragraphIndex) => {
        content.push(<p key={`${index}-p-${paragraphIndex}`}>{paragraph}</p>);
      });
    } else if (kind === "code" || kind === "terminal") {
      content.push(<Code key={index} value={value} terminal={kind === "terminal"} />);
    } else if (kind === "warning" || kind === "note" || kind === "info" || kind === "tip") {
      content.push(<aside key={index} className={`dp-callout dp-callout-${kind}`}><strong>{kind}</strong><div>{value}</div></aside>);
    } else if (kind === "preview" || kind === "blank") {
      content.push(<div key={index} className="dp-inline-preview" role="img" aria-label="Concept preview"><span>Concept preview</span><i /><i /><i /></div>);
    } else if (kind === "skip") {
      content.push(<small key={index} className="dp-section-caption">{value}</small>);
    }
  });
  flushBullets();
  return content;
}

function Article({ id, go, assistantEndpoint }) {
  const page = PAGES[id];
  const [active, setActive] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [vote, setVote] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [checked, setChecked] = useState(false);
  const article = useRef(null);
  const related = [...new Set([...(sideExtras[page.group] || []), ...(MENUS[page.group] || []).flatMap(([, ids]) => ids)])]
    .filter((pageId) => PAGES[pageId]);
  const currentIndex = related.indexOf(id);

  const jumpToSection = (index) => {
    setActive(index);
    document.getElementById(`dp-section-${index}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const root = article.current?.closest(".dp-root");
    const updateActiveSection = () => {
      let current = 0;
      page.sections.forEach(([,], index) => {
        if ((document.getElementById(`dp-section-${index}`)?.getBoundingClientRect().top ?? Infinity) < 170) current = index;
      });
      setActive(current);
    };
    root?.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => root?.removeEventListener("scroll", updateActiveSection);
  }, [page]);

  const submitQuestion = async (event) => {
    event.preventDefault();
    if (!question.trim() || busy) return;
    setBusy(true);
    setAnswer("");
    try {
      const response = await fetch(assistantEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim(), context: page }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Assistant request failed");
      setAnswer(data.answer || "No answer returned.");
      setQuestion("");
    } catch (error) {
      setAnswer(`Unable to answer: ${error.message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`dp-doc-layout ${collapsed ? "dp-collapsed" : ""} ${id === "tooling-cli" ? "dp-tooling-guide" : ""}`}>
      <aside className="dp-sidebar" aria-label={`${page.group} documentation navigation`}>
        <button type="button" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "Expand guide navigation" : "Collapse guide navigation"}>
          {collapsed ? "→" : "←|"}
        </button>
        {!collapsed && <>
          <b>{page.group === "CMS" ? "Start building" : page.group === "Apps" ? "Build apps" : "Related guides"}</b>
          {related.map((pageId) => (
            <button type="button" key={pageId} className={pageId === id ? "dp-active" : ""} aria-current={pageId === id ? "page" : undefined} onClick={() => go(pageId)}>
              {PAGES[pageId].title}
            </button>
          ))}
          <div className="dp-language">◎ English</div>
        </>}
      </aside>

      <main className="dp-article" ref={article}>
        <div className="dp-doc-kicker"><b className="dp-accent">{page.group}</b><span>Developer documentation / {page.group}</span></div>
        <header className="dp-guide-heading">
          <h1>{page.title}</h1>
          <p className="dp-lead">{page.summary}</p>
          <div className="dp-guide-meta">
            <span>◷ {Math.max(2, Math.ceil(JSON.stringify(page).length / 1200))} min read</span>
            <span>Developer guide</span>
            <span>{page.sections.length} sections</span>
          </div>
        </header>

        {page.intro && <div className="dp-guide-intro"><p>{page.intro}</p></div>}
        {['create-app', 'quickstart', 'themes'].includes(id) && <div className="dp-callout dp-callout-info"><strong>Before you begin</strong><div>Commands and examples are illustrative. Review permissions and test changes in a development account before using them in production.</div></div>}

        <div className="dp-guide-sections">
          {page.sections.map(([title, blocks], index) => (
            <section className="dp-guide-section" key={title} id={`dp-section-${index}`}>
              <div className="dp-section-title-row"><span className="dp-section-number">{String(index + 1).padStart(2, "0")}</span><h2>{title}</h2></div>
              <div className="dp-section-content"><ArticleBlocks blocks={blocks} /></div>
            </section>
          ))}
        </div>

        {page.code && <section className="dp-implementation"><div className="dp-section-title-row"><span className="dp-section-number">{id === "tooling-cli" ? "CLI" : "EX"}</span><h2>{id === "tooling-cli" ? "Quick command reference" : "Implementation example"}</h2></div>{id === "tooling-cli" && <p>Run these from your project folder. Use the commands that fit your workflow.</p>}<Code value={page.code} terminal={id === "tooling-cli"} /></section>}
        {page.task && <label className="dp-task"><input type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} />{page.task}</label>}

        <div className="dp-feedback"><span>Was this guide helpful?</span><span>{["Yes", "No"].map((value) => <button type="button" className={vote === value ? "dp-active" : ""} aria-pressed={vote === value} key={value} onClick={() => setVote(value)}>{value}</button>)}</span></div>
        {vote && <p className="dp-thanks" role="status">Thanks for your feedback.</p>}

        <div className="dp-prevnext">
          {currentIndex > 0 && <button type="button" onClick={() => go(related[currentIndex - 1])}><small>Previous guide</small><strong>{PAGES[related[currentIndex - 1]].title}</strong></button>}
          {currentIndex >= 0 && currentIndex < related.length - 1 && <button type="button" onClick={() => go(related[currentIndex + 1])}><small>Next guide</small><strong>{PAGES[related[currentIndex + 1]].title}</strong></button>}
        </div>

        <form className="dp-ask" onSubmit={submitQuestion}>
          {answer && <div role="status" className="dp-answer"><div className="dp-answer-head"><b>✦ Alchemize AI</b><button type="button" aria-label="Close answer" onClick={() => setAnswer("")}>×</button></div><div className="dp-answer-text">{answer}</div></div>}
          <div className="dp-ask-label">✦ Ask AI <span>Powered by AI</span></div>
          <input id="dp-question" maxLength={2000} placeholder="Ask a question about this guide…" value={question} onChange={(event) => setQuestion(event.target.value)} />
          <button aria-label="Send question" disabled={busy || !question.trim()}>{busy ? "…" : "↑"}</button>
        </form>
      </main>

      <aside className="dp-toc" aria-label="On this page">
        <b>On this page</b>
        {page.sections.map(([title], index) => <button type="button" key={title} className={active === index ? "dp-active" : ""} aria-current={active === index ? "location" : undefined} onClick={() => jumpToSection(index)}>{title}</button>)}
      </aside>
    </div>
  );
}
export default function DeveloperPortal({
  initialPage = "changelog",
  onBack = () => window.location.assign("/account"),
  assistantEndpoint = "http://127.0.0.1:8787/api/docs/ask",
}) {
  const routerNavigate = useNavigate();
  const { search } = useLocation();
  const requested = new URLSearchParams(search).get("page");
  const id = Object.hasOwn(PAGES, requested) ? requested :
    Object.hasOwn(PAGES, initialPage) ? initialPage : "changelog";
  const [query, setQuery] = useState("");
  const root = useRef(null);
  const history = useRef([]);

  const go = (pageId) => {
    if (!Object.hasOwn(PAGES, pageId)) return;
    history.current.push(id);

    setQuery("");
    routerNavigate(`/developer?page=${encodeURIComponent(pageId)}`);
    root.current?.scrollTo(0, 0);
  };

  const back = () => {
    const previous = history.current.pop();
    if (previous) {
      routerNavigate("/developer?page=" + encodeURIComponent(previous), { replace: true });
      root.current?.scrollTo(0, 0);
    } else {
      onBack?.();
    }
  };

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") setQuery("");
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.getElementById("dp-search")?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    root.current?.scrollTo(0, 0);
    const active = root.current?.querySelector(".dp-sidebar .dp-active");
    const sidebar = active?.closest(".dp-sidebar");
    if (active && sidebar) sidebar.scrollTop = Math.max(0, active.offsetTop - sidebar.offsetTop - 100);
  }, [id]);

  const searchResults = query.trim()
    ? Object.entries(PAGES).filter(([, page]) => page.title.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 12)
        .map(([pageId, page]) => ({ id: pageId, title: page.title, description: page.summary }))
    : [];

  const navigateHeader = (target, href) => {
    if (["build-with-ai", "login", "signup"].includes(target)) {
      window.location.assign(href);
    } else if (PAGES[target]) {
      go(target);
    } else {
      window.location.assign(href);
    }
  };

  const askAssistant = () => {
    const input = document.getElementById("dp-question");
    if (input) input.focus();
    else go("quickstart");
  };

  return (
    <div className="dp-root" ref={root}>
      <DeveloperHeader
        activePage={id}
        activeGroup={PAGES[id]?.group}
        searchValue={query}
        searchResults={searchResults}
        onSearchChange={setQuery}
        onSearchSelect={go}
        onAssistant={askAssistant}
        onNavigate={navigateHeader}
      />
      <div className="dp-body">
        {id === "api" ? <Suspense fallback={<p role="status">Loading API reference&hellip;</p>}><APIReference /></Suspense>
          : id === "changelog" ? <Changelog go={go} />
            : ["docs", "basics", "community"].includes(id) ? <Landing key={id} page={id} go={go} />
              : id === "account" ? <div className="dp-account"><h1>Create developer account</h1><p>Account registration is not connected to this local frontend. Use your existing authentication backend.</p><button className="dp-orange" onClick={onBack}>Return to dashboard</button></div>
                : <Article key={id} id={id} go={go} assistantEndpoint={assistantEndpoint} />}
      </div>
      <Footer go={go} compact={!(["docs", "basics", "community", "changelog"].includes(id)) || id === "api"} />
      <button className="dp-back" onClick={back} aria-label="Previous local page">‹ Back</button>
    </div>
  );
}
