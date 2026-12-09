import { useRef, useState } from "react";
import "./SEO.css";

const y = true;

const groups = [
  [
    "Generate Leads",
    [
      ["Agent Hub", "", y],
      [
        "Agent Builder",
        "",
        "Build and deploy custom agents with advanced automation and event-based triggers."
      ],
      ["Prospecting agent", "", y],
      ["Nurture Agent (Beta)", "", y],
      ["Content Agent (Beta)", "", y],
      ["Customer agent", "", y],
      [
        "AEO (Beta)",
        "",
        "Get started with 25 prompts, each run daily across 3 engines, for 5,000 answers per month. Purchase the AEO Answers Limit Increase for additional prompts and tracking volume."
      ],
      [
        "SEO recommendations & optimizations",
        "Basic recommendations.",
        "Advanced recommendations, full site auditing, and topics."
      ],
      [
        "Ad management",
        "3 connected accounts. Website audience creation only.",
        "500 connected accounts. 5 contact and company list audiences. 50 ad conversion events."
      ],
      [
        "Ad retargeting",
        "All available ad types\n2 audiences",
        "All available ad types\n5 audiences"
      ],
      [
        "Simple ad automation",
        "",
        "Unlimited simple workflows per form, with unlimited actions."
      ],
      [
        "Ad conversion events",
        "",
        "Up to 50 synced events to ad accounts"
      ],
      [
        "CRM segments",
        "10 active CRM segments\n1,000 static CRM segments\nAdditional limits",
        "Up to 1,200 active CRM segments and 1,200 static CRM segments. Create random samples from any CRM segment."
      ],
      ["Filter insights in segments (Beta)", y, y],
      ["Segment analytics (Beta)", y, y],
      ["Web visitor segments (Beta)", "", y],
      ["AI Segment Suggestions (Beta)", "", y],
      [
        "Live chat",
        "Includes alchemizetechnologies branding",
        "Remove alchemizetechnologies branding"
      ],
      [
        "Conversational bots",
        "Limited features",
        "Additional features"
      ],
      [
        "Facebook Messenger integration",
        "Send and receive simple messages and quick replies",
        "Includes advanced Messenger bot branching and advanced reporting"
      ],
      ["Draggable chat widget", "", y],
      ["Logged-in visitor identification", "", y],
      [
        "WhatsApp integration",
        "",
        "Up to 1,000 messages per month"
      ],
      [
        "CTAs",
        "",
        "Includes custom targeting by device type, country, referral URL, and more."
      ],
      [
        "Social media",
        "",
        "50 connected accounts, 10K posts/mo, post scheduling"
      ],
      ["Lead scoring", "", "Up to 5 scores."]
    ]
  ],
  [
    "Automate Marketing",
    [
      [
        "Email marketing",
        "2,000 email sends per calendar month, with alchemizetechnologies branding",
        "10x marketing contact tier email send limit per calendar month\nRemove alchemizetechnologies branding\nAdditional features"
      ],
      [
        "Email automation",
        "1 automated action",
        "Unlimited actions, plus omni-channel marketing automation"
      ],
      [
        "Email health reporting",
        "Limited features",
        "Additional features"
      ],
      ["Messaging Insights (Beta)", "", y],
      ["A/B testing", "", y],
      ["Smart content for marketing email", "", y],
      ["Advanced personalization", "", y],
      [
        "Programmable email",
        "",
        "Includes email marketing content powered by CRM object data."
      ],
      [
        "AI email template upload (Beta)",
        "",
        "100 template uploads per account per month."
      ],
      [
        "Cookie Management Tools",
        "Create up to 100 consent banners with different geotargeting rules, languages, and banner templates. Includes support for GPC signals. Allow visitors to update their consent preferences with the cookie settings button.",
        "Create up to 100 consent banners with different geotargeting rules, languages, and banner templates. Includes support for GPC signals. Allow visitors to update their consent preferences with the cookie settings button. Remove alchemizetechnologies branding."
      ],
      [
        "Reporting dashboard",
        "10 dashboards, 50 reports per dashboard",
        "75 dashboards, 50 reports per dashboard"
      ],
      [
        "Website traffic analytics",
        "Standard web analytics dashboard",
        "Customizable website traffic analytics"
      ],
      [
        "Custom reporting",
        "",
        "Up to 100 custom reports and 10 million events per custom reporting query"
      ],
      ["SEO analytics", "", y],
      ["Google Search Console integration", "", y],
      ["Marketing studio (Beta)", "", y],
      ["Campaign Agent", "", y],
      ["Campaign management", "", y],
      [
        "Campaign reporting",
        "",
        "5,000 campaigns per account"
      ],
      ["alchemizetechnologies Work (Beta)", "", "Full automation"],
      ["Video creation & editing", "", y],
      [
        "Omni-channel marketing automation",
        "",
        "Up to 300 workflows for 10 teams."
      ],
      ["Brand Identity", "", y]
    ]
  ]
];

const features = [
  [
    "Understand how to optimize your content in one convenient location",

    "With limited time to learn the ins-and-outs of website best practices, it can be difficult to understand where to focus your efforts to have the biggest impact on content performance.\n\nThat’s where alchemizetechnologies’s recommendation tools come in. You’ll get actionable recommendations on how to optimize your website’s speed, mobile performance, on-page SEO, accessibility, and more."
  ],
  [
    "Plan your content strategy and build search authority",

    "Today, search engines reward websites whose content is organized by topics. alchemizetechnologies’s content strategy tool makes it easy to discover and rank for the topics that matter to you and your customers.\n\nYou’ll get topic suggestions based on relevance, competition, and popularity, as well as access to monthly search data so you can estimate how ranking for specific topics will translate to organic traffic gains. Then, use alchemizetechnologies’s integrated content tools to create clusters of web pages and blog content around each of your core topics.\n\nEasily designate canonical URLs to focus your search authority on your most influential pages, track all your important topics in one dashboard, and watch your traffic increase over time as you build search authority."
  ],
  [
    "Report on your performance and rank in search",

    "Get detailed reports from alchemizetechnologies’s SEO tools, ranging from what terms and topics people are searching for, to where your content ranks for any given query.\n\nGet data straight from Google that can be used to inform your SEO strategy when you integrate Google Search Console with alchemizetechnologies. Metrics like total impressions, average position, and clickthrough rate will tell you exactly where your content stands in Google’s search results so you can lean into what’s working, and take steps to improve what isn’t."
  ]
];

function Cell({ v }) {
  return v === true ? (
    <span className="seo-check" aria-label="Included">
      ✓
    </span>
  ) : (
    v || null
  );
}

export default function SEO() {
  const pricing = useRef(null);

  const [sticky, setSticky] = useState(false);
  const [chat, setChat] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [modal, setModal] = useState("");
  const [saved, setSaved] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  const open = (title) => {
    setSaved(false);
    setModal(title);
  };

  const compare = () => {
    setChat(false);

    pricing.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  const sales = () => (
    <button
      className="seo-primary"
      onClick={() => open("Talk to Sales")}
    >
      Talk to Sales
    </button>
  );

  const trial = () => (
    <button
      className="seo-outline"
      onClick={() => open("Start 14-day trial")}
    >
      Start 14-day trial
    </button>
  );

  const handleMessage = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    setMessages((previous) => [
      ...previous,
      text,
      "This is a local demo. Explore the comparison table or open a sales request for more information."
    ]);

    setText("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    try {
      localStorage.setItem(
        "seo-local-request",
        JSON.stringify({
          type: modal,
          ...Object.fromEntries(
            new FormData(e.currentTarget)
          )
        })
      );

      setSaved(true);
    } catch {
      alert("Unable to save request locally.");
    }
  };

  return (
    <div
      className="seo-page"
      onScroll={(e) =>
        setSticky(e.currentTarget.scrollTop > 440)
      }
    >
      {/* Sticky Header */}

      <div
        className={
          "seo-sticky " + (sticky ? "seo-visible" : "")
        }
      >
        <span className="seo-question">♧</span>

        <div>
          <strong>Have questions?</strong>

          <p>
            Our product expert can answer questions and
            tailor a solution for you.
          </p>
        </div>

        <div className="seo-actions">
          {sales()}
          {trial()}
        </div>
      </div>

      {/* Hero Section */}

      <section className="seo-hero">
        <div>
          <h1>
            Turn search into your best source of traffic
          </h1>

          <p>
            Great content only works if people can find it.
            SEO recommendations scan your pages, landing
            pages, and blog posts for issues and tell you
            exactly how to fix them. So you can climb the
            rankings and bring in more organic traffic.
          </p>

          <p>
            Unlock this and more with Marketing Hub
            Professional.
          </p>

          <div className="seo-hero-cta">
            {sales()}

            <div>
              <button
                className="seo-link"
                onClick={() => open("Start 14-day trial")}
              >
                Start 14-day trial
              </button>

              {" | "}

              <button
                className="seo-link"
                onClick={compare}
              >
                View pricing
              </button>
            </div>
          </div>
        </div>

        {/* Image will be added later */}

        <div
          className="seo-image-placeholder"
          aria-hidden="true"
        />
      </section>

      {/* Introduction */}

      <h2 className="seo-intro">
        alchemizetechnologies’s SEO tools are integrated with all our
        content tools, so you never miss an optimization
        opportunity
      </h2>

      {/* Feature Sections */}

      {features.map(([title, copy], i) => (
        <section
          className={
            "seo-feature " +
            (i % 2 ? "seo-reverse" : "")
          }
          key={title}
        >
          {/* Image will be added later */}

          <div
            className="seo-image-placeholder"
            aria-hidden="true"
          />

          <div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        </section>
      ))}

      {/* Pricing Comparison */}

      <div className="seo-pricing" ref={pricing}>
        {groups.map(([title, rows], i) => (
          <section key={title}>
            <div className="seo-table-head">
              <h2>{title}</h2>

              {i === 0 && (
                <>
                  <div>
                    <b>Free Marketing tools</b>

                    <span>Your current plan</span>
                  </div>

                  <div>
                    <b>Marketing Hub Professional</b>

                    {sales()}
                  </div>
                </>
              )}
            </div>

            <table>
              <tbody>
                {rows.map(([name, free, professional]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>

                    <td>
                      <Cell v={free} />
                    </td>

                    <td>
                      <Cell v={professional} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}

        <p className="seo-catalog">
          View the{" "}
          <a
            href="https://legal.hubspot.com/hubspot-product-and-services-catalog"
            target="_blank"
            rel="noreferrer"
          >
            Product &amp; Services Catalog ↗
          </a>{" "}
          for full technical limits and definitions
        </p>
      </div>

      {/* Floating Chat Button */}

      <button
        className="seo-chat-toggle"
        aria-label={chat ? "Close chat" : "Open chat"}
        onClick={() => setChat(!chat)}
      >
        {chat ? (
          "×"
        ) : (
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 4h13a2 2 0 0 1 2 2v10H9l-5 4z" />
            <path d="M8 1h12a2 2 0 0 1 2 2v10" />
          </svg>
        )}
      </button>

      {/* Chatbot */}

      {chat && (
        <aside
          className={
            "seo-chat " +
            (expanded ? "seo-expanded" : "")
          }
        >
          <header>
            <span>🤖</span>

            <div>
              <b>HubBot</b>
              <small>Demo assistant</small>
            </div>

            <button
              aria-label="Expand chat"
              onClick={() => setExpanded(!expanded)}
            >
              ⤢
            </button>

            <button
              aria-label="Close chat"
              onClick={() => setChat(false)}
            >
              ×
            </button>
          </header>

          <div className="seo-chat-body">
            <p>
              Hi! Have questions about Marketing Hub
              features? I’m here to help. 😊
            </p>

            <p>What would you like to do next?</p>

            <div className="seo-quick">
              <button
                onClick={() => open("Talk to Sales")}
              >
                💬 Chat with sales
              </button>

              <button
                onClick={() => open("Book a meeting")}
              >
                📅 Book a meeting
              </button>

              <button onClick={compare}>
                💰 Pricing and plans
              </button>
            </div>

            {messages.map((message, i) => (
              <p
                key={i}
                className={i % 2 ? "" : "seo-user"}
              >
                {message}
              </p>
            ))}
          </div>

          <form onSubmit={handleMessage}>
            <input
              aria-label="Chat message"
              placeholder="Ask me anything..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <button
              type="submit"
              aria-label="Send message"
            >
              ➤
            </button>
          </form>

          <small>
            Demo assistant · No live AI connection
          </small>
        </aside>
      )}

      {/* Sales and Trial Modal */}

      {modal && (
        <div
          className="seo-overlay"
          onClick={() => setModal("")}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={modal}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="seo-close"
              onClick={() => setModal("")}
              aria-label="Close"
            >
              ×
            </button>

            <h2>{modal}</h2>

            <p>
              Marketing Hub Professional · Local preview
            </p>

            {saved ? (
              <p role="status">
                Your request was saved locally.
                No request was sent.
              </p>
            ) : (
              <form onSubmit={handleSave}>
                <label>
                  Name

                  <input
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </label>

                <label>
                  Work email

                  <input
                    name="email"
                    type="email"
                    placeholder="Enter your work email"
                    required
                  />
                </label>

                <label>
                  Company

                  <input
                    name="company"
                    placeholder="Enter company name"
                    required
                  />
                </label>

                <button
                  type="submit"
                  className="seo-primary"
                >
                  Save demo request
                </button>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}