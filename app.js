const projects = [
  {
    name: "Campus Eats",
    role: "Backend",
    idea: "A campus app for students to check daily cafeteria menus and split group food orders.",
    owner: "Lina",
    contact: "lina.htu@example.com",
  },
  {
    name: "Study Room Radar",
    role: "Frontend",
    idea: "A live board showing which library and building study rooms are currently open.",
    owner: "Omar",
    contact: "@omar.codes",
  },
  {
    name: "Lab Gear Swap",
    role: "Design",
    idea: "A peer board where engineering students can lend or borrow microcontrollers and lab kits.",
    owner: "Sara",
    contact: "sara.design@example.com",
  },
  {
    name: "HTU Ride Share",
    role: "Mobile",
    idea: "Carpool matching for HTU students commuting from the same neighborhood.",
    owner: "Zaid",
    contact: "079-555-0142",
  },
];

let activeRole = "All";

const projectList = document.getElementById("project-list");
const roleFilters = document.getElementById("role-filters");
const postForm = document.getElementById("post-form");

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
    emptyMessage.textContent = "No projects need this role yet.";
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

postForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(postForm);
  const name = String(formData.get("name") || "").trim();
  const role = String(formData.get("role") || "").trim();
  const idea = String(formData.get("idea") || "").trim();
  const owner = String(formData.get("owner") || "").trim();
  const contact = String(formData.get("contact") || "").trim();

  if (!name || !role || !idea || !owner || !contact) return;

  projects.unshift({ name, role, idea, owner, contact });
  postForm.reset();

  if (activeRole !== "All" && activeRole !== role) {
    activeRole = "All";
    updateFilterButtons();
  }

  renderProjects();
});

updateFilterButtons();
renderProjects();
