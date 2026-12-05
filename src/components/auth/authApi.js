export async function authRequest(path, { method = "POST", body } = {}) {
  let response;
  try {
    response = await fetch(`/api/auth${path}`, {
      method,
      credentials: "same-origin",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Could not reach authentication server. Start the Python API and try again.");
  }

  if (response.status === 204) return null;

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The authentication server returned an invalid response.");
  }
  if (!response.ok) {
    const message = typeof result.detail === "string"
      ? result.detail
      : "Authentication failed. Please try again.";
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return result;
}

export function saveAuthenticatedProfile(user) {
  const email = user.email?.trim().toLowerCase() || "";
  const accountId = email || String(user.id || "");
  if (!accountId) {
    throw new Error("The authentication server did not return an account identifier.");
  }

  const storedAccounts = localStorage.getItem("accountProfiles") || localStorage.getItem("googleAccounts");
  const accounts = storedAccounts ? JSON.parse(storedAccounts) : {};
  if (!accounts || Array.isArray(accounts) || typeof accounts !== "object") {
    throw new Error("Saved account data is invalid. Clear this browser's saved accounts and try again.");
  }

  const existingAccount = accounts[accountId]
    || Object.values(accounts).find((account) => (
      account && typeof account.email === "string" && account.email.trim().toLowerCase() === email
    ))
    || {};
  const timestamp = new Date().toISOString();
  const profile = {
    ...existingAccount,
    sub: String(user.id || existingAccount.sub || accountId),
    name: user.name?.trim() || existingAccount.name || email.split("@")[0],
    email: email || existingAccount.email || "",
    role: user.role || "",
    companyName: user.companyName || "",
    companyEmail: user.companyEmail || "",
    companyWebsite: user.companyWebsite || "",
    accountCreated: Boolean(user.accountCreated),
    picture: user.picture || existingAccount.picture || "",
    createdAt: existingAccount.createdAt || user.createdAt || timestamp,
    updatedAt: timestamp,
  };

  localStorage.setItem("accountProfiles", JSON.stringify({
    ...accounts,
    [accountId]: profile,
  }));
  localStorage.setItem("currentAccountId", accountId);
  localStorage.removeItem("googleUser");
  const createdEmail = localStorage.getItem("createdAccountEmail")?.toLowerCase();
  if (user.accountCreated) {
    localStorage.setItem("createdAccountEmail", email);
  } else if (createdEmail === email) {
    localStorage.removeItem("createdAccountEmail");
  }
  return profile;
}
