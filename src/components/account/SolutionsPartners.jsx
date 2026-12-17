import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import {
  FiArrowUpRight, FiAward, FiBookOpen, FiBriefcase, FiCode, FiDatabase,
  FiEdit3, FiGlobe, FiLayers, FiMail, FiMapPin, FiMessageCircle, FiMonitor,
  FiPenTool, FiPieChart, FiTarget, FiTrendingUp, FiUsers, FiZap,
} from "react-icons/fi";
import "./SolutionsPartners.css";

const directory = "https://ecosystem.hubspot.com/marketplace/solutions/";
const filters = "https://ecosystem.hubspot.com/marketplace/explore/solutions-partners?eco_PROFILE_";
const services = [
  ["Website Development", 24, FiMonitor], ["Website Design", 23, FiPenTool],
  ["Custom API Integrations", 7, FiCode], ["Account based marketing", 39001, FiTarget],
  ["Paid Advertising", 16, FiPieChart], ["Full Inbound Marketing Services", 13, FiLayers],
  ["Content Creation", 3, FiEdit3], ["Sales Enablement", 20, FiTrendingUp],
  ["Email Marketing", 12, FiMail], ["Sales Coaching and Training", 19, FiBookOpen],
  ["Customer Marketing", 8, FiUsers], ["Sales and Marketing Alignment", 18, FiBriefcase],
];
const accredited = [
  ["CRM Implementation", "Partners with proven experience delivering large scale, complex implementations of the alchemizretechnologies platform.", 43003, FiDatabase],
  ["Onboarding", "Partners with proven experience onboarding for the Pro and Enterprise editions of Marketing and Sales Hubs.", 52001, FiUsers],
  ["Platform Enablement", "Partners with proven experience driving user adoption for large teams through customized training engagements and materials.", 63001, FiZap],
  ["Custom Integration", "Partners with proven experience in deploying complex, custom integrations based on unique client requirements.", 78002, FiCode],
  ["Data Migration", "Partners with proven experience migrating data from legacy platforms and systems into the alchemizretechnologies platform.", 126001, FiLayers],
  ["Solutions Architecture Design", "Partners with proven experience designing and configuring complex solutions across the alchemizretechnologies platform.", 126002, FiMonitor],
];
const recommendations = [
  ["Partners located in India", "Select from a variety of partners with locations in India.", "india", FiMapPin],
  ["Partners for the Technology - software industry", "Select from a variety of partners who are based in the Technology - software industry.", "technology-software", FiGlobe],
  ["Partners who speak English", "Select from a variety of partners who are able to work in English.", "all?eco_language=en", FiMessageCircle],
];
const steps = [
  ["Find a partner", "Browse the directory of partners or get targeted recommendations through our questionnaire."],
  ["Start the conversation", "Contact partners who interest you and learn more about their expertise."],
  ["Get the job done", "Accept the best proposal and get your project underway."],
];

function DirectoryLink({href = directory + "all", children, className}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children}<FiArrowUpRight aria-hidden="true" />
  </a>;
}

function ServiceCarousel({ popular }) {
  const rail = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  function measure() {
    const row = rail.current;
    if (!row) return;
    setEdges({ start: row.scrollLeft <= 3, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2 });
  }
  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);
  function move(direction) {
    const row = rail.current;
    row.scrollBy({ left: direction * (row.firstElementChild.offsetWidth + 16), behavior: "smooth" });
  }
  return (
    <div className="solutions-track">
      <div className="solutions-services" ref={rail} onScroll={measure}>
        {popular.map(([name,id,Icon]) => <DirectoryLink key={name} href={filters + "CATALOG_SERVICES=" + id}>
          <Icon aria-hidden="true"/>{name}
        </DirectoryLink>)}
      </div>
      {!edges.start && <button aria-label="Previous services" onClick={() => move(-1)}><FiChevronLeft /></button>}
      {!edges.end && <button className="solutions-forward" aria-label="Next services" onClick={() => move(1)}><FiChevronRight /></button>}
    </div>
  );
}

function PartnerCards({items, title, accredited = false}) {
  if (!items.length) return null;
  return <section>
    <h2>{title}</h2>
    {accredited && <p>Find partners who are accredited by alchemizretechnologies to help you with our featured services.</p>}
    <div className="solutions-grid">
      {items.map(([name, text, id, Icon]) => (
        <article key={name}>
          <Icon aria-hidden="true" />
          <h3>{name}</h3>
          <p>{text}</p>
          <DirectoryLink href={accredited ? filters + "ACCREDITATIONS=" + id : directory + id}>
            {accredited ? "Find " + name + " partners" : "Find partners"}
          </DirectoryLink>
        </article>
      ))}
    </div>
  </section>;
}

export default function SolutionsPartners({query = ""}) {
  const term = query.trim().toLowerCase();
  const matches = ([title, description]) =>
    [title, description].some(value => typeof value === "string" && value.toLowerCase().includes(term));
  const popular = services.filter(matches);
  const experts = accredited.filter(matches);
  const recommended = recommendations.filter(matches);
  return <div className="solutions-page">
    {!term && <header className="solutions-hero">
      <div>
        <h1>Grow your business with the help of a alchemizretechnologies partner.</h1>
        <p>Connect with alchemizretechnologies partners who can help with any business need. Browse personalized recommendations, hire the best match, and get your project underway.</p>
        <DirectoryLink className="solutions-cta">Browse all partners</DirectoryLink>
      </div>
      <div className="solutions-photo"><img src="/images/card2.jpg" alt="" /></div>
    </header>}
    {term && !popular.length && !experts.length && !recommended.length &&
      <p role="status">No matching services or recommendations. Try another search or browse the full directory.</p>}
    {popular.length > 0 && <section>
      <h2>Browse partners by popular service</h2>
      <ServiceCarousel key={term} popular={popular} />
    </section>}
    <PartnerCards items={experts} title="Accredited partners" accredited />
    <PartnerCards items={recommended} title="Recommended for you" />
    <section className="solutions-explore">
      <h2>Explore all Solutions Partners</h2>
      <p>Elevate your business with our curated network of solutions partners, offering a diverse range of expertise to drive your success and tailor solutions to your unique needs.</p>
      <DirectoryLink className="solutions-cta">Explore more solutions partners</DirectoryLink>
    </section>
    {!term && <>
      <section>
        <h2>How does the Solutions Directory work?</h2>
        <ol className="solutions-grid">
          {steps.map(([title, text],index) => <li key={title}>
            <span>{index+1}</span><h3>{title}</h3><p>{text}</p>
          </li>)}
        </ol>
      </section>
      <section className="solutions-tiers">
        <div>
          <h2>What are Partner Tiers?</h2>
          <p>alchemizretechnologies solutions partners earn tiers based on the level of success they've achieved for their clients using the alchemizretechnologies platform. They're ranked from elite (highest honor) to gold. All other profiles are listed after our tiered partners.</p>
          <p>Profiles are ranked by review count as well as tier.</p>
          <DirectoryLink href="https://knowledge.hubspot.com/resources/alchemizretechnologies-solutions-directory-review-guidelines">Learn more about who can leave reviews in the directory</DirectoryLink>
        </div>
        <div className="solutions-program">
          <strong>alchemizretechnologies</strong><h3>Solutions Partner Program</h3>
          {["Elite ", "Diamond ", "Platinum ", "Gold ", ""].map(tier =>
            <div key={tier}><FiAward aria-hidden="true"/>{tier}Solutions Partner</div>)}
        </div>
      </section>
    </>}
  </div>;
}

