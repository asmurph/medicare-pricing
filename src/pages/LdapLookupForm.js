import { fetchUserInfo } from "../auth";
import { heading, panel } from "../ui";

export function ldapLookupForm() {
  return `${heading("IDENTITY", "LDAP user lookup", "Look up a user through the configured LDAP API.")}
    ${panel("User lookup", "Enter your credentials and the username to look up.", `<form id="ldap-lookup-form">
      <div class="fields">
        <label class="field"><span>Username</span><input name="bindUsername" type="text" autocomplete="username" required></label>
        <label class="field"><span>Password</span><input name="password" type="password" autocomplete="current-password" required></label>
        <label class="field"><span>Lookup username</span><input name="lookupUsername" type="text" autocomplete="off" required></label>
      </div>
      <button class="button primary" type="submit">Get user info</button>
      <div id="ldap-lookup-result" class="ldap-lookup-result" role="status" aria-live="polite"></div>
    </form>`)}`;
}

export async function submitLdapLookupForm(form) {
  const submitButton = form.querySelector('button[type="submit"]');
  const result = form.querySelector("#ldap-lookup-result");
  const formData = new FormData(form);

  submitButton.disabled = true;
  result.textContent = "Loading...";

  try {
    const user = await fetchUserInfo({
      bindUsername: formData.get("bindUsername"),
      password: formData.get("password"),
      lookupUsername: formData.get("lookupUsername")
    });
    const output = document.createElement("pre");
    output.textContent = JSON.stringify(user, null, 2);
    result.replaceChildren(output);
  } catch (error) {
    result.textContent = error && error.message ? error.message : "Unexpected error.";
  } finally {
    form.elements.namedItem("password").value = "";
    submitButton.disabled = false;
  }
}
