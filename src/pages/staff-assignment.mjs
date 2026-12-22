export const staffCategories = [
  ["CMD Research Analysts", "cmd-research-analysts"],
  ["CMDs Staff", "cmds-staff"],
  ["Medical Policy Specialists", "medical-policy-specialists"],
  ["Medical Research Consultants", "medical-research-consultants"],
  ["Nurses Staff", "nurses-staff"],
  ["Pricing Staff", "pricing-staff"],
  ["Business Analysts", "business-analysts"]
];

export function createStaffLoader(getStaff) {
  const cache = new Map();
  return (team) => {
    const category = staffCategories.find(([label]) => label === team)?.[1];
    if (!category) return null;
    if (!cache.has(category)) {
      const request = getStaff(category).catch((error) => {
        cache.delete(category);
        throw error;
      });
      cache.set(category, request);
    }
    return cache.get(category);
  };
}

export async function updateStaffSelect(select, team, loadStaff, preserve = false) {
  const selected = preserve ? select.value : "";
  const requestId = String(Number(select.dataset.staffRequest || 0) + 1);
  select.dataset.staffRequest = requestId;
  select.dataset.staffReady = "";
  select.replaceChildren(new Option(team ? "Loading staff..." : "Select team first", ""));
  if (selected) select.add(new Option(selected, selected, true, true));

  const request = loadStaff(team);
  if (!request) {
    select.options[0].textContent = team ? "Staff unavailable for this team" : "Select team first";
    return;
  }
  try {
    const staff = await request;
    if (select.dataset.staffRequest !== requestId) return;
    select.replaceChildren(new Option(staff.length ? "Select staff..." : "No staff available", ""));
    for (const name of new Set(staff)) select.add(new Option(name, name));
    if (selected && !staff.includes(selected)) select.add(new Option(selected, selected));
    select.value = selected;
    select.dataset.staffReady = "true";
  } catch (error) {
    if (select.dataset.staffRequest !== requestId) return;
    select.options[0].textContent = "Could not load staff";
    throw error;
  }
}
