// Sample practice challenges for visitors to explore. Not official internship task assignments.
const challenges = [
  {id:1,title:"Sales Snapshot",track:"Data Analytics",difficulty:"Beginner",description:"Explore a small shop's weekly sales to spot top products and busy days.",outcome:"A clean summary table and two clear sales charts.",objective:"Use a sample sales spreadsheet to answer which products and days had the strongest sales.",skills:["Spreadsheet formulas","Sorting and filtering","Basic charts"],tools:"Excel or Google Sheets",deliverable:"A cleaned workbook with a summary sheet, two charts, and three written insights.",time:"2–3 hours"},
  {id:2,title:"Customer Feedback Explorer",track:"Data Analytics",difficulty:"Beginner",description:"Group customer survey responses and identify the most common feedback themes.",outcome:"A short findings report with a simple visual breakdown.",objective:"Turn a small customer feedback table into useful insights about overall satisfaction.",skills:["Data cleaning","Counting and grouping","Communicating insights"],tools:"Excel or Google Sheets",deliverable:"A one-page report with a chart and recommendations.",time:"2–3 hours"},
  {id:3,title:"Monthly Expense Tracker",track:"Data Analytics",difficulty:"Intermediate",description:"Categorize expenses, compare spending across months, and highlight patterns.",outcome:"An organized expense dashboard showing trends and category totals.",objective:"Explore a small expense dataset and make it easier to track where money goes.",skills:["Pivot tables","SUMIF or SUMIFS","Data visualization"],tools:"Excel or Google Sheets",deliverable:"A workbook with categorized expenses, monthly summaries, and dashboard charts.",time:"3–4 hours"},
  {id:4,title:"Churn Investigation",track:"Data Analytics",difficulty:"Advanced",description:"Use customer records to examine which groups are more likely to stop using a service.",outcome:"An evidence-based summary of churn patterns and possible next steps.",objective:"Calculate churn rates for different customer groups and explain possible patterns without assuming causation.",skills:["Conditional calculations","Grouping and segmentation","Analytical reasoning"],tools:"Excel, SQL (optional)",deliverable:"A churn comparison table, charts, and a brief interpretation.",time:"4–6 hours"},
  {id:5,title:"Responsive Landing Page",track:"Web Development",difficulty:"Beginner",description:"Build an inviting landing page for a fictional community event.",outcome:"A responsive page with a hero, event details, and a clear call to action.",objective:"Create a readable one-page website using semantic structure and mobile-friendly styles.",skills:["Semantic HTML","CSS layout","Responsive design"],tools:"VS Code, HTML, CSS",deliverable:"A working landing page with desktop and mobile layouts.",time:"2–3 hours"},
  {id:6,title:"Personal Portfolio",track:"Web Development",difficulty:"Beginner",description:"Design a personal site that introduces you and showcases sample projects.",outcome:"A polished portfolio with About, Projects, and Contact sections.",objective:"Present your skills and practice work in a clear, easy-to-navigate site.",skills:["HTML sections","CSS styling","Navigation links"],tools:"VS Code, HTML, CSS",deliverable:"A responsive portfolio website with at least three sections.",time:"3–4 hours"},
  {id:7,title:"Smart Contact Form",track:"Web Development",difficulty:"Intermediate",description:"Create a form that checks visitor inputs and shows friendly feedback.",outcome:"An interactive contact form with client-side validation.",objective:"Use JavaScript to check required form fields and display appropriate messages without reloading.",skills:["HTML forms","DOM events","Input validation"],tools:"HTML, CSS, JavaScript",deliverable:"A styled form with accessible validation and a demo success message (no server submission).",time:"3–4 hours"},
  {id:8,title:"Interactive Product Gallery",track:"Web Development",difficulty:"Advanced",description:"Build a mock product catalog with filtering and an in-page detail view.",outcome:"A responsive catalog visitors can filter and explore without refreshing.",objective:"Manage a small product dataset and update the interface dynamically based on visitor actions.",skills:["Arrays and objects","DOM rendering","Event handling"],tools:"HTML, CSS, JavaScript",deliverable:"A functional catalog with filters, product details, and an empty state.",time:"4–6 hours"}
];

const grid = document.getElementById("challengeGrid");
const trackFilter = document.getElementById("trackFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const challengeSearch = document.getElementById("challengeSearch");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const dialog = document.getElementById("challengeDialog");
const dialogContent = document.getElementById("dialogContent");

function makeElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}
function makeBadge(text, extraClass = "") {
  return makeElement("span", `tag ${extraClass}`, text);
}
function renderChallenges() {
  const track = trackFilter.value;
  const level = difficultyFilter.value;
  const search = challengeSearch.value.trim().toLowerCase();
  const shown = challenges.filter(item =>
    (track === "all" || item.track === track) &&
    (level === "all" || item.difficulty === level) &&
    item.title.toLowerCase().includes(search)
  );
  grid.replaceChildren();
  shown.forEach(item => {
    const card = makeElement("article", "challenge-card");
    card.append(makeElement("span", "card-index", `CHALLENGE ${String(item.id).padStart(2,"0")}`));
    const badges = makeElement("div", "card-badges");
    badges.append(makeBadge(item.track, `tag-track ${item.track === "Web Development" ? "tag-web" : ""}`), makeBadge(item.difficulty, "tag-level"));
    card.append(badges, makeElement("h3", "", item.title), makeElement("p", "card-description", item.description));
    const outcome = makeElement("p", "card-outcome", item.outcome);
    outcome.prepend(makeElement("strong", "", "Expected outcome"));
    card.append(outcome);
    const button = makeElement("button", "view-button");
    button.type = "button";
    button.append(document.createTextNode("View challenge"), makeElement("span", "", "↗"));
    button.setAttribute("aria-label", `View ${item.title} challenge`);
    button.addEventListener("click", () => openChallenge(item));
    card.append(button);
    grid.append(card);
  });
  resultsCount.textContent = `Showing ${shown.length} of ${challenges.length} challenges`;
  emptyState.hidden = shown.length > 0;
}
function infoBlock(label, content, asList = false) {
  const block = makeElement("div", "info-block");
  block.append(makeElement("h3", "", label));
  if (asList) {
    const list = makeElement("ul");
    content.forEach(skill => list.append(makeElement("li", "", skill)));
    block.append(list);
  } else block.append(makeElement("p", "", content));
  return block;
}
function openChallenge(item) {
  dialogContent.replaceChildren();
  const badges = makeElement("div", "card-badges");
  badges.append(makeBadge(item.track, `tag-track ${item.track === "Web Development" ? "tag-web" : ""}`), makeBadge(item.difficulty, "tag-level"));
  const info = makeElement("div", "dialog-info");
  info.append(
    infoBlock("Objective", item.objective),
    infoBlock("Skills to practise", item.skills, true),
    infoBlock("Suggested tools", item.tools),
    infoBlock("Estimated time", item.time),
    infoBlock("What to produce", item.deliverable),
    infoBlock("Expected result", item.outcome)
  );
  dialogContent.append(badges, makeElement("h2", "", item.title), makeElement("p", "dialog-summary", item.description), info);
  document.getElementById("dialogTitle").textContent = item.title;
  dialog.showModal();
}
function resetFilters() {
  trackFilter.value = "all";
  difficultyFilter.value = "all";
  challengeSearch.value = "";
  renderChallenges();
}
[trackFilter,difficultyFilter].forEach(el => el.addEventListener("change",renderChallenges));
challengeSearch.addEventListener("input",renderChallenges);
document.getElementById("resetFilters").addEventListener("click",resetFilters);
document.getElementById("emptyReset").addEventListener("click",resetFilters);
document.getElementById("closeDialog").addEventListener("click",() => dialog.close());
document.getElementById("doneDialog").addEventListener("click",() => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
// Native <details> handles the desktop and mobile Internship submenu.
renderChallenges();
