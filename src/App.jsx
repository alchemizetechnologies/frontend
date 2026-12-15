import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Dashboard from "./components/pages/dashboard";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Pricing from "./components/pages/Pricing";
import MarketingPlus from "./components/pages/MarketingPlus";
import SmartCrm from "./components/pages/SmartCrm";
import SalesHub from "./components/pages/SalesHub";
import ServiceHub from "./components/pages/ServiceHub";
import ContentHub from "./components/pages/ContentHub";
import Bundle from "./components/pages/Bundle";
import SitePage from "./components/pages/SitePage";
import Footer from "./components/shared/footer";
import AuthPage from "./components/auth/AuthPage";
import RequireAuth from "./components/auth/RequireAuth";
import OnboardingRole from "./components/onboarding/OnboardingRole";
import CompanyWebsite from "./components/onboarding/CompanyWebsite";
import AccountReview from "./components/account/AccountReview";
import AccountWelcome, {
  OnboardingLoading,
} from "./components/account/AccountWelcome";
import EmailSync from "./components/onboarding/EmailSync";
import AiAssistSetup from "./components/onboarding/AiAssistSetup";
import AiToolsSetup from "./components/onboarding/AiToolsSetup";
import AccountDetails from "./components/account/AccountDetails";
import AccountSelection from "./components/account/AccountSelection";
import AccountWorkspace from "./components/account/AccountWorkspace";
import AccountsDashboard from "./components/account/AccountsDashboard";
import AccountContact from "./components/account/AccountContact";

// Companies Page
import Companies from "./components/crm/companies";

// Developer Portal
import DeveloperPortal from "./components/developer/DeveloperPortal";
import CMSDocs from "./components/developer/CMSDocsData.jsx";
import APIReference from "./components/developer/APIReference.jsx";

const developerRoutes = {
  Home: "/developer?page=docs",
  Apps: "/developer?page=create-app",
  "Get Started": "/developer?page=quickstart",
  APIs: "/developer?page=api",
  "Developer Tooling": "/developer?page=tooling-cli",
  "Build with AI": "/developer?page=tooling-agents",
  Changelog: "/developer?page=changelog",
  "Log In": "/login",
  "Sign up": "/signup",
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="/dashboard"
          element={
            <>
              <Dashboard />
              <Footer />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <About />
              <Footer />
            </>
          }
        />

        <Route
          path="/contact"
          element={
            <>
              <Contact />
              <Footer />
            </>
          }
        />

        <Route
          path="/pricing"
          element={
            <>
              <Pricing />
              <Footer />
            </>
          }
        />

        <Route
          path="/pricing/marketing-plus"
          element={
            <>
              <MarketingPlus />
              <Footer />
            </>
          }
        />

        <Route
          path="/pricing/smart-crm"
          element={
            <>
              <SmartCrm />
              <Footer />
            </>
          }
        />

        <Route
          path="/pricing/sales"
          element={
            <>
              <SalesHub />
              <Footer />
            </>
          }
        />

        <Route
          path="/pricing/service"
          element={
            <>
              <ServiceHub />
              <Footer />
            </>
          }
        />

        <Route
          path="/pricing/content"
          element={
            <>
              <ContentHub />
              <Footer />
            </>
          }
        />

        <Route
          path="/pricing/bundle"
          element={
            <>
              <Bundle />
              <Footer />
            </>
          }
        />

        {/* Authentication */}

        <Route
          path="/signup"
          element={<AuthPage mode="signup" />}
        />

        <Route
          path="/login"
          element={<AuthPage mode="login" />}
        />

        {/* Account Dashboard */}

        <Route
          path="/account"
          element={<RequireAuth><AccountSelection /></RequireAuth>}
        />

        <Route
          path="/account/:accountId"
          element={<RequireAuth><AccountDetails /></RequireAuth>}
        />

        <Route
          path="/workspace/:accountNumber/dashboard"
          element={<RequireAuth><AccountsDashboard /></RequireAuth>}
        />

        <Route
          path="/workspace/:accountNumber"
          element={<RequireAuth><AccountWorkspace /></RequireAuth>}
        />

        <Route
          path="/workspace/:accountNumber/contacts"
          element={<RequireAuth><AccountContact /></RequireAuth>}
        />

        <Route
          path="/contacts"
          element={<RequireAuth><AccountContact /></RequireAuth>}
        />

        <Route
          path="/companies"
          element={<RequireAuth><Companies /></RequireAuth>}
        />

        {/* Developer Portal Routes */}

        <Route
          path="/developer"
          element={<DeveloperPortal initialPage="changelog" />}
        />

        <Route
          path="/developer/cms-docs"
          element={
            <CMSDocs
              onNavigate={(target) => {
                window.location.assign(developerRoutes[target] || "/developer");
              }}
            />
          }
        />

        <Route
          path="/developer/api-reference"
          element={<DeveloperPortal initialPage="api" />}
        />

        <Route
          path="/api-reference"
          element={<DeveloperPortal initialPage="api" />}
        />

        <Route
          path="/developer/*"
          element={<DeveloperPortal />}
        />

        {/* Onboarding Routes */}

        <Route
          path="/onboarding/role"
          element={<OnboardingRole />}
        />

        <Route
          path="/onboarding/company-website"
          element={<CompanyWebsite />}
        />

        <Route
          path="/onboarding/review"
          element={<AccountReview />}
        />

        <Route
          path="/onboarding/welcome"
          element={<AccountWelcome />}
        />

        <Route
          path="/onboarding/email-sync"
          element={<EmailSync />}
        />

        <Route
          path="/onboarding/ai-loading"
          element={<OnboardingLoading />}
        />

        <Route
          path="/onboarding/ai-assist"
          element={<AiAssistSetup />}
        />

        <Route
          path="/onboarding/ai-tools"
          element={<AiToolsSetup />}
        />

        {/* Fallback Route */}

        <Route
          path="*"
          element={
            <>
              <SitePage />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;