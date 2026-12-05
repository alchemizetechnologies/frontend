import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { authRequest, saveAuthenticatedProfile } from "./authApi";

export default function RequireAuth({ children }) {
  const location = useLocation();
  const [status, setStatus] = useState("checking");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;
    authRequest("/me", { method: "GET" })
      .then(({ user }) => {
        saveAuthenticatedProfile(user);
        if (active) setStatus(user.accountCreated ? "authenticated" : "onboarding");
      })
      .catch((error) => {
        if (!active) return;
        if (error.status === 401) {
          setStatus("unauthenticated");
          return;
        }
        setErrorMessage(error instanceof Error ? error.message : "Could not verify your session.");
        setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);

  if (status === "checking") {
    return <p role="status">Checking your sign-in...</p>;
  }
  if (status === "unauthenticated") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (status === "onboarding") {
    return <Navigate to="/onboarding/role" replace />;
  }
  if (status === "error") {
    return (
      <main>
        <p role="alert">{errorMessage}</p>
        <Link to="/login">Go to sign in</Link>
      </main>
    );
  }
  return children;
}
