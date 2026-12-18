import { Component, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import RequireAuth from "./components/auth/RequireAuth";

import "./components/developer/Documentation.css";

const Dashboard = lazy(() => import("./components/pages/dashboard"));
const About = lazy(() => import("./components/pages/About"));
const Contact = lazy(() => import("./components/pages/Contact"));
const Pricing = lazy(() => import("./components/pages/Pricing"));
const MarketingPlus = lazy(() => import("./components/pages/MarketingPlus"));
const SmartCrm = lazy(() => import("./components/pages/SmartCrm"));
const SalesHub = lazy(() => import("./components/pages/SalesHub"));
const ServiceHub = lazy(() => import("./components/pages/ServiceHub"));
const ContentHub = lazy(() => import("./components/pages/ContentHub"));
const Bundle = lazy(() => import("./components/pages/Bundle"));
const SitePage = lazy(() => import("./components/pages/SitePage"));
const PrivacyPolicy = lazy(() => import("./components/pages/PrivacyPolicy"));
const ManageCookies = lazy(() => import("./components/pages/ManageCookies"));
const WebinarRegistration = lazy(() => import("./components/pages/WebinarRegistration"));
const Footer = lazy(() => import("./components/shared/footer"));
const AuthPage = lazy(() => import("./components/auth/AuthPage"));
const OnboardingRole = lazy(() => import("./components/onboarding/OnboardingRole"));
const CompanyWebsite = lazy(() => import("./components/onboarding/CompanyWebsite"));
const AccountReview = lazy(() => import("./components/account/AccountReview"));
const AccountWelcome = lazy(() => import("./components/account/AccountWelcome"));
const OnboardingLoading = lazy(() => import("./components/account/AccountWelcome").then(module => ({ default: module.OnboardingLoading })));
const EmailSync = lazy(() => import("./components/onboarding/EmailSync"));
const AiAssistSetup = lazy(() => import("./components/onboarding/AiAssistSetup"));
const AiToolsSetup = lazy(() => import("./components/onboarding/AiToolsSetup"));
const AccountDetails = lazy(() => import("./components/account/AccountDetails"));
const AccountSelection = lazy(() => import("./components/account/AccountSelection"));
const AccountWorkspace = lazy(() => import("./components/account/AccountWorkspace"));
const AccountsDashboard = lazy(() => import("./components/account/AccountsDashboard"));
const AccountContact = lazy(() => import("./components/account/AccountContact"));
const Companies = lazy(() => import("./components/crm/companies"));
const DeveloperPortal = lazy(() => import("./components/developer/DeveloperPortal"));
const CMSDocs = lazy(() => import("./components/developer/CMSDocsData.jsx"));
const BuildWithAI = lazy(() => import("./components/developer/BuildWithAI.jsx"));

class PageBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <main role="alert" className="p-5">
          <h1>Page could not load</h1>
          <p>Reload this page or return to the developer documentation.</p>
          <button className="btn btn-dark me-3" onClick={() => window.location.reload()}>Reload</button>
          <a href="/developer?page=docs">Developer documentation</a>
        </main>
      );
    }
    return this.props.children;
  }
}

const developerRoutes = {
  Home: "/developer?page=docs",
  Apps: "/developer?page=create-app",
  "Get Started": "/developer?page=quickstart",
  CMS: "/developer/cms-docs",
  APIs: "/developer/api-reference",
  "Developer Tooling": "/developer?page=tooling-cli",
  "Build with AI": "/developer/build-with-ai?doc=introduction",
  Changelog: "/developer?page=changelog",
  "Log In": "/login",
  "Sign up": "/signup",
};

function App() {
  return (
    <PageBoundary>
      <Suspense fallback={<div role="status" className="p-5">Loading page&hellip;</div>}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Public pages */}
            <Route path="/dashboard" element={<><Dashboard /><Footer /></>} />
            <Route path="/about" element={<><About /><Footer /></>} />
            <Route path="/contact" element={<><Contact /><Footer /></>} />
            <Route path="/privacy-policy" element={<><PrivacyPolicy /><Footer /></>} />
            <Route path="/manage-cookies" element={<><ManageCookies /><Footer /></>} />
            <Route path="/webinar/inbound-agent" element={<WebinarRegistration />} />
            <Route path="/pricing" element={<><Pricing /><Footer /></>} />
            <Route path="/pricing/marketing-plus" element={<><MarketingPlus /><Footer /></>} />
            <Route path="/pricing/smart-crm" element={<><SmartCrm /><Footer /></>} />
            <Route path="/pricing/sales" element={<><SalesHub /><Footer /></>} />
            <Route path="/pricing/service" element={<><ServiceHub /><Footer /></>} />
            <Route path="/pricing/content" element={<><ContentHub /><Footer /></>} />
            <Route path="/pricing/bundle" element={<><Bundle /><Footer /></>} />

            {/* Authentication */}
            <Route path="/signup" element={<AuthPage mode="signup" />} />
            <Route path="/login" element={<AuthPage mode="login" />} />

            {/* Account Dashboard */}
            <Route path="/account" element={<RequireAuth><AccountSelection /></RequireAuth>} />
            <Route path="/account/:accountId" element={<RequireAuth><AccountDetails /></RequireAuth>} />
            <Route path="/marketplace-settings/:accountNumber/downloads/:downloadTab" element={<RequireAuth><AccountsDashboard /></RequireAuth>} />
            <Route path="/workspace/:accountNumber/dashboard" element={<RequireAuth><AccountsDashboard /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/smart-crm" element={<RequireAuth><AccountsDashboard pricingRoute="smart-crm" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/customer-platform" element={<RequireAuth><AccountsDashboard pricingRoute="customer-platform" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/free-tools" element={<RequireAuth><AccountsDashboard pricingRoute="free-tools" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/marketers" element={<RequireAuth><AccountsDashboard pricingRoute="marketers" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/marketing" element={<RequireAuth><AccountsDashboard pricingRoute="marketing" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/sales" element={<RequireAuth><AccountsDashboard pricingRoute="sales" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/service" element={<RequireAuth><AccountsDashboard pricingRoute="service" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/content" element={<RequireAuth><AccountsDashboard pricingRoute="content" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/data" element={<RequireAuth><AccountsDashboard pricingRoute="data" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/revenue" element={<RequireAuth><AccountsDashboard pricingRoute="revenue" /></RequireAuth>} />
            <Route path="/pricing/:accountNumber/for-you" element={<RequireAuth><AccountsDashboard pricingRoute /></RequireAuth>} />
            <Route path="/workspace/:accountNumber" element={<RequireAuth><AccountWorkspace /></RequireAuth>} />
            <Route path="/academy/:accountNumber" element={<RequireAuth><AccountsDashboard initialNav="academy" /></RequireAuth>} />
            <Route path="/workspace/:accountNumber/contacts" element={<RequireAuth><AccountContact /></RequireAuth>} />
            <Route path="/contacts" element={<RequireAuth><AccountContact /></RequireAuth>} />
            <Route path="/companies" element={<RequireAuth><Companies /></RequireAuth>} />

            {/* Developer Portal */}
            <Route path="/developer" element={<DeveloperPortal initialPage="changelog" />} />
            <Route
              path="/developer/cms-docs"
              element={
                <CMSDocs onNavigate={(target) => {
                  window.location.assign(developerRoutes[target] || "/developer");
                }} />
              }
            />
            <Route path="/developer/api-reference" element={<DeveloperPortal initialPage="api" />} />
            <Route path="/api-reference" element={<DeveloperPortal initialPage="api" />} />

            {/* Build with AI */}
            <Route path="/developer/build-with-ai" element={<BuildWithAI />} />
            <Route path="/build-with-ai" element={<Navigate to="/developer/build-with-ai?doc=introduction" replace />} />
            <Route path="/developer/*" element={<DeveloperPortal />} />

            {/* Onboarding */}
            <Route path="/onboarding/role" element={<OnboardingRole />} />
            <Route path="/onboarding/company-website" element={<CompanyWebsite />} />
            <Route path="/onboarding/review" element={<AccountReview />} />
            <Route path="/onboarding/welcome" element={<AccountWelcome />} />
            <Route path="/onboarding/email-sync" element={<EmailSync />} />
            <Route path="/onboarding/ai-loading" element={<OnboardingLoading />} />
            <Route path="/onboarding/ai-assist" element={<AiAssistSetup />} />
            <Route path="/onboarding/ai-tools" element={<AiToolsSetup />} />

            {/* Fallback */}
            <Route path="*" element={<><SitePage /><Footer /></>} />
          </Routes>
        </BrowserRouter>
      </Suspense>
    </PageBoundary>
  );
}

export default App;
