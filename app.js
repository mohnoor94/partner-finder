const LISTINGS_URL = "https://ktbyxagfsjvpcillucid.supabase.co/rest/v1/listings";
// Safe to publish. Never put the secret key here.
const SUPABASE_KEY = "sb_publishable_4G5jO1Sdf1woxkJibNu6Jw_uocPHojW";

let projects = [];
let loadState = "loading"; // "loading", "ready" or "failed"
let loadError = "";
let activeRole = "All";

const projectList = document.getElementById("project-list");
const roleFilters = document.getElementById("role-filters");
const postForm = document.getElementById("post-form");
const postButton = postForm.querySelector("button[type=submit]");
const postStatus = document.getElementById("post-status");

async function requestListings(query, options = {}) {
  let response;
  try {
    response = await fetch(LISTINGS_URL + query, {
      ...options,
      headers: { apikey: SUPABASE_KEY, ...options.headers },
    });
  } catch {
    throw new Error("can't reach the database, check your connection");
  }
  if (!response.ok) {
    const details = await response.json().catch(() => ({}));
    throw new Error(details.message || `the database returned error ${response.status}`);
  }
  return response;
}

async function loadProjects() {
  try {
    const response = await requestListings(
      "?select=project,role_needed,idea,name,contact&order=posted_at.desc,id.desc"
    );
    const rows = await response.json();
    projects = rows.map((row) => ({
      name: row.project,
      role: row.role_needed,
      idea: row.idea,
      owner: row.name,
      contact: row.contact,
    }));
    loadState = "ready";
  } catch (error) {
    console.error(error);
    loadState = "failed";
    loadError = error.message;
  }
  renderProjects();
}

async function saveProject(project) {
  await requestListings("", {
    method: "POST",
    headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      project: project.name,
      role_needed: project.role,
      idea: project.idea,
      name: project.owner,
      contact: project.contact,
    }),
  });
}

function getEmptyMessage() {
  if (loadState === "loading") return "Loading projects…";
  if (loadState === "failed") {
    return `Projects didn't load: ${loadError}. Refresh the page to try again.`;
  }
  if (activeRole === "All") return "No projects yet. Post the first one.";
  return "No projects need this role yet.";
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const title = document.createElement("h3");
  title.textContent = project.name;

  const role = document.createElement("p");
  role.textContent = `Role needed: ${project.role}`;

  const idea = document.createElement("p");
  idea.textContent = project.idea;

  const owner = document.createElement("p");
  owner.textContent = `By: ${project.owner}`;

  const contact = document.createElement("p");
  contact.textContent = `Contact: ${project.contact}`;

  card.append(title, role, idea, owner, contact);
  return card;
}

function renderProjects() {
  projectList.replaceChildren();

  const visibleProjects =
    activeRole === "All"
      ? projects
      : projects.filter((project) => project.role === activeRole);

  if (visibleProjects.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = getEmptyMessage();
    projectList.append(emptyMessage);
    return;
  }

  for (const project of visibleProjects) {
    projectList.append(createProjectCard(project));
  }
}

function updateFilterButtons() {
  const buttons = roleFilters.querySelectorAll("button[data-role]");
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.role === activeRole));
  }
}

roleFilters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-role]");
  if (!button) return;

  activeRole = button.dataset.role;
  updateFilterButtons();
  renderProjects();
});

postForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(postForm);
  const name = String(formData.get("name") || "").trim();
  const role = String(formData.get("role") || "").trim();
  const idea = String(formData.get("idea") || "").trim();
  const owner = String(formData.get("owner") || "").trim();
  const contact = String(formData.get("contact") || "").trim();

  if (!name || !role || !idea || !owner || !contact) return;

  const project = { name, role, idea, owner, contact };
  postButton.disabled = true;
  postStatus.textContent = "";

  try {
    await saveProject(project);
  } catch (error) {
    console.error(error);
    postStatus.textContent = `Your project wasn't posted: ${error.message}. Try again.`;
    return;
  } finally {
    postButton.disabled = false;
  }

  postForm.reset();
  postStatus.textContent = "Project posted.";

  if (activeRole !== "All" && activeRole !== role) {
    activeRole = "All";
    updateFilterButtons();
  }

  if (loadState === "ready") {
    projects.unshift(project);
    renderProjects();
  } else {
    await loadProjects();
  }
});

updateFilterButtons();
renderProjects();
loadProjects();
