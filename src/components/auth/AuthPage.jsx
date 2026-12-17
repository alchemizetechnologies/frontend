import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AuthPage.css";
import { authRequest, saveAuthenticatedProfile } from "./authApi";
import { readCurrentAccount } from "../account/accountStorage";

function AlchemizeMark({ login = false }) {
  return (
    <div className={"auth-alchemize-logo" + (login ? " auth-alchemize-logo-login" : "")} aria-label="Alchemize Technologies">
      <span className="auth-alchemize-mark" aria-hidden="true">A</span>
      <span className="auth-alchemize-name">
        <strong>Alchemize</strong>
        <small>Technologies</small>
      </span>
    </div>
  );
}

function GoogleSignInButton({ width = 364, onSuccess, onError }) {
  const buttonRef = useRef(null);

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId || !buttonRef.current) return;

    const renderButton = () => {
      if (!window.google?.accounts?.id || !buttonRef.current) return;

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => {
          try {
            onSuccess(response.credential);
          } catch {
            onError("Could not read the Google sign-in response. Please try again.");
          }
        },
      });

      buttonRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(buttonRef.current, {
        type: "standard",
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        width,
      });
    };

    if (window.google?.accounts?.id) {
      renderButton();
      return;
    }

    const existingScript = document.querySelector('script[data-google-identity]');
    if (existingScript) {
      existingScript.addEventListener("load", renderButton, { once: true });
      return () => existingScript.removeEventListener("load", renderButton);
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.dataset.googleIdentity = "true";
    script.addEventListener("load", renderButton, { once: true });
    document.head.appendChild(script);

    return () => script.removeEventListener("load", renderButton);
  }, [onError, onSuccess, width]);

  return <div className="google-signin-host" ref={buttonRef} aria-label="Continue with Google" />;
}

function OtpInput({ value, onChange, disabled }) {
  return (
    <div className="otp-input-row">
      <div className="otp-digit-boxes" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <span
            key={index}
            className={index === value.length && value.length < 6 ? "active" : ""}
          >
            {value[index] || ""}
          </span>
        ))}
      </div>
      <input
        id="login-otp"
        className="otp-native-input"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        aria-label="6-digit verification code"
        aria-labelledby="login-otp-label"
        value={value}
        maxLength={6}
        pattern="[0-9]{6}"
        required
        disabled={disabled}
        onChange={(event) => {
          onChange(event.target.value.replace(/\D/g, "").slice(0, 6));
        }}
        onFocus={(event) => {
          const end = event.currentTarget.value.length;
          event.currentTarget.setSelectionRange(end, end);
        }}
        onClick={(event) => {
          const end = event.currentTarget.value.length;
          event.currentTarget.setSelectionRange(end, end);
        }}
      />
    </div>
  );
}

function getAccountDashboardPath() {
  const account = readCurrentAccount();
  if (!account?.accountNumber) {
    throw new Error("Your account dashboard is not ready. Please complete account setup.");
  }
  return `/workspace/${encodeURIComponent(account.accountNumber)}/dashboard`;
}

export default function AuthPage({ mode = "signup" }) {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");
  const [authNotice, setAuthNotice] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const handleEmailSubmit = useCallback(async (event) => {
    event.preventDefault();
    const emailAddress = email.trim().toLowerCase();
    if (!emailAddress) {
      setAuthError("Enter your email address.");
      return;
    }

    setAuthError("");
    setAuthNotice("");
    setIsSubmitting(true);
    try {
      if (!isSignup && otpSent) {
        const result = await authRequest("/login/verify", {
          body: { email: emailAddress, otp },
        });
        const account = saveAuthenticatedProfile(result.user);
        setAuthError("");
        if (account.accountCreated) {
          navigate(getAccountDashboardPath(), { replace: true });
        } else {
          navigate("/onboarding/role", { replace: true });
        }
        return;
      }

      const result = await authRequest(isSignup ? "/register" : "/login", {
        body: isSignup
          ? { email: emailAddress, password, name: name.trim() }
          : { email: emailAddress, password },
      });
      if (result.verificationRequired) {
        setOtp("");
        setOtpSent(true);
        setAuthNotice(result.message || "We sent a verification code to your email.");
        setAuthError("");
        return;
      }
      const account = saveAuthenticatedProfile(result.user);
      setAuthError("");
      if (isSignup) {
        localStorage.removeItem("createdAccountEmail");
        navigate("/onboarding/role");
      } else if (account.accountCreated) {
        navigate(getAccountDashboardPath(), { replace: true });
      } else {
        navigate("/onboarding/role", { replace: true });
      }
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Authentication failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }, [email, isSignup, name, navigate, otp, otpSent, password]);

  const handleGoogleSuccess = useCallback(async (credential) => {
    setIsSubmitting(true);
    try {
      const result = await authRequest("/google", {
        body: { credential, intent: isSignup ? "signup" : "login" },
      });
      if (result.verificationRequired) {
        setEmail(result.email);
        setOtp("");
        setOtpSent(true);
        setAuthNotice(result.message || "We sent a verification code to your email.");
        setAuthError("");
        return;
      }
      const account = saveAuthenticatedProfile(result.user);
      setAuthError("");
      if (isSignup) {
        localStorage.removeItem("createdAccountEmail");
        navigate("/onboarding/role");
      } else if (account.accountCreated) {
        navigate(getAccountDashboardPath(), { replace: true });
      } else {
        navigate("/onboarding/role", { replace: true });
      }
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Google sign-in failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }, [isSignup, navigate]);

  const handleGoogleError = useCallback((message) => {
    setAuthError(message);
  }, []);

  return (
    <main className={"auth-page " + mode}>
      <div className="auth-main">
        {isSignup ? (
          <section className="signup-card" aria-label="Create account">
            <AlchemizeMark />
            <h1>Create your account</h1>
            <p className="auth-subtitle">100% free. No credit card needed.</p>

            <div className="social-buttons">
              <GoogleSignInButton width={410} onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
            </div>
            <div className="auth-divider"><span>OR</span></div>
            <form className="email-auth-form" onSubmit={handleEmailSubmit}>
              <label htmlFor="signup-name">Name</label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={100}
              />
              <label htmlFor="signup-email">Email address</label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={8}
                maxLength={128}
                required
              />
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating account..." : "Create account with email"}
              </button>
            </form>
            {authError && <p className="auth-error" role="alert">{authError}</p>}
            <p className="auth-note">Your account is securely saved to the database.</p>

            <p className="auth-terms">
              By continuing, you acknowledge Alchemize Technologies&apos; <a href="/privacy-policy">Privacy<br className="term-break" /> Policy</a> and agree to get occasional product updates and<br className="desktop-break" /> promotional emails.
            </p>
            <p className="auth-switch">Have an account? <Link to="/login">Sign in</Link></p>
          </section>
        ) : (
          <section className="login-card" aria-label="Sign in">
            <AlchemizeMark login />
            <h1>Sign in</h1>
            <p className="login-create">or <Link to="/signup">create an account</Link></p>
            <div className="login-provider-options">
              <GoogleSignInButton width={364} onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
            </div>
            <div className="login-divider"><span>OR</span></div>
            <form className="email-auth-form" onSubmit={handleEmailSubmit}>
              <label htmlFor="login-email">Email</label>
              <input id="login-email" type="email" autoComplete="email"
                placeholder="Enter your email" value={email} autoFocus
                onChange={(event) => { setEmail(event.target.value); setAuthError(""); setAuthNotice(""); }} required />
              {otpSent ? (
                <>
                  <label id="login-otp-label" htmlFor="login-otp">6-digit verification code</label>
                  <OtpInput
                    value={otp}
                    disabled={isSubmitting}
                    onChange={(nextOtp) => {
                      setOtp(nextOtp);
                      setAuthError("");
                    }}
                  />
                  <button type="button" className="otp-back-button" onClick={() => {
                    setOtpSent(false);
                    setOtp("");
                    setAuthError("");
                  }}>
                    Use another email or password
                  </button>
                </>
              ) : (
                <>
                  <label htmlFor="login-password">Password</label>
                  <input id="login-password" type="password" autoComplete="current-password"
                    placeholder="Enter your password" value={password}
                    onChange={(event) => { setPassword(event.target.value); setAuthError(""); }}
                    maxLength={128} required />
                </>
              )}
              <button type="submit" disabled={!validEmail || (otpSent ? otp.length !== 6 : !password) || isSubmitting}>
                {isSubmitting
                  ? (otpSent ? "Verifying..." : "Sending OTP...")
                  : (otpSent ? "Verify and sign in" : "Send OTP and sign in")}
              </button>
            </form>
            {authNotice && <p className="auth-note" role="status">{authNotice}</p>}
            {authError && <p className="auth-error" role="alert">{authError}</p>}
            <div className="login-demo">
              <span>See how Alchemize Technologies can help you achieve your growth goals.</span>
              <Link to="/contact">Get a demo</Link>
            </div>
          </section>
        )}
      </div>
      <footer className="auth-footer">
        <span>&copy;2026 Alchemize Technologies. All Rights Reserved.</span>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/manage-cookies">Manage Cookies</a>
      </footer>
    </main>
  );
}
