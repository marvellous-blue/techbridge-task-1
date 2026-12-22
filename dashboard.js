"use strict";
// Demo content inspired by the TechBridge learning journey, not official task briefs.
const tracks = {
  web: [
    ["TechBridge Landing Page","Build a welcoming first page for the internship website.","Use semantic HTML and CSS to introduce TechBridge, its purpose, and a clear call to action.","A responsive landing page with clear navigation and a call to action."],
    ["Programs Page","Present Data Analytics and Web Development tracks.","Design distinct program sections explaining what each track teaches and why it matters.","A clean programs page with both tracks and responsive layouts."],
    ["Internship Roadmap","Map the eight tasks across the 30-day journey.","Build a readable task timeline and allow visitors to explore each track.","An interactive internship roadmap page."],
    ["Internship Experience","Explain practical activities and what interns can expect.","Create a polished section about the real work involved in the internship.","An informative, accessible internship experience page."],
    ["Challenge Hub","Make internship-style challenges easy to explore.","Build challenge cards, track and difficulty filters, and modal details.","A functioning interactive Challenge Hub."],
    ["Intern Dashboard","Track practical tasks and learn about web frameworks.","Build a dashboard with progress calculations, task filters, modals, and a technology explorer.","A working responsive progress dashboard."],
    ["Responsive Refinement","Improve accessibility and layouts across pages.","Audit mobile navigation, contrast, keyboard interactions, and spacing.","A consistent, usable experience across screen sizes."],
    ["Final Project Showcase","Package and demonstrate your internship work.","Polish the project, test key interactions, and explain what you built.","A published portfolio-ready website with a project summary."]
  ],
  data: [
    ["Spreadsheet Foundations","Explore a small sample dataset and organize its columns.","Use filtering, sorting, and basic formulas to understand a dataset.","A structured spreadsheet with initial observations."],
    ["Data Cleaning","Prepare messy records for trustworthy analysis.","Identify blank fields, duplicates, and inconsistent formatting.","A cleaned dataset and a short change log."],
    ["Exploratory Analysis","Find patterns and answer simple business questions.","Summarize categories, calculate totals and averages, and identify useful trends.","A summary table and written insights."],
    ["Charts and Stories","Explain findings visually with clear charts.","Choose suitable visuals and write captions that explain the patterns.","A concise report with labeled charts."],
    ["Sales Dashboard","Create a simple view of key sales indicators.","Build an interactive or filterable dashboard for a practice dataset.","A sales dashboard with meaningful KPIs."],
    ["Customer Insights","Compare customer groups and their behaviors.","Segment sample customer records and communicate clear findings.","A customer insight report with charts."],
    ["SQL Fundamentals","Practise querying information from tables.","Write SELECT, WHERE, GROUP BY, and ORDER BY queries on example data.","A collection of queries with brief explanations."],
    ["Final Analysis Showcase","Present an end-to-end analysis project.","Clean, analyze, visualize, and explain a dataset from start to finish.","A portfolio-ready analysis report and dashboard."]
  ]
};
const technology = {
  next: {title:"Next.js",desc:"Next.js is a React framework designed for building full-stack web applications. It adds routing, rendering options, and optimizations around React.",uses:"Often used for interactive websites and web applications that benefit from server-side features and flexible rendering.",url:"https://nextjs.org/docs"},
  vue: {title:"Vue.js",desc:"Vue is a JavaScript framework for building user interfaces with reusable components and reactive data.",uses:"Used for adding interactivity to websites or creating larger single-page applications.",url:"https://vuejs.org/guide/introduction.html"},
  angular: {title:"Angular",desc:"Angular is a web framework with built-in tools for components, routing, forms, and dependency injection.",uses:"Commonly used for structured, large-scale web applications built by teams.",url:"https://angular.dev/overview"},
  backend: {title:"Backend Development",desc:"The frontend is what visitors see and interact with. A backend runs server-side logic, processes requests, and can store or retrieve information from databases.",uses:"A dashboard could eventually use a backend to sign in interns and safely sync task completion across devices. This demo only saves progress in your browser.",url:"https://nodejs.org/en/learn",examples:["Node.js — JavaScript server runtime","Express.js — Node.js web/API framework","Django — Python web framework"]}
};
const $ = id => document.getElementById(id);
const storeKey = "techbridge-dashboard-progress-v1";
function readSaved() {
  try { const raw = JSON.parse(localStorage.getItem(storeKey));
    if (raw && typeof raw === "object") return {web: Array.isArray(raw.web) ? [...new Set(raw.web.filter(n => Number.isInteger(n) && n >= 1 && n <= 8))] : [], data: Array.isArray(raw.data) ? [...new Set(raw.data.filter(n => Number.isInteger(n) && n >= 1 && n <= 8))] : []};
  } catch (err) { /* storage blocked or invalid: use demo defaults */ }
  return {web: [],data: []};
}
const completed = readSaved();
let activeTrack = "web";
let activeFilter = "all";
function saveProgress() { try { localStorage.setItem(storeKey,JSON.stringify(completed)); } catch(err) { $("feedback").textContent = "Progress updated for this visit, but browser storage is unavailable."; } }
function taskData() { return tracks[activeTrack].map((row,index) => ({id:index+1,title:row[0],description:row[1],objective:row[2],deliverable:row[3]})); }
function statusFor(task) {
  if (completed[activeTrack].includes(task.id)) return "completed";
  const earliest = taskData().find(t => !completed[activeTrack].includes(t.id));
  return earliest && earliest.id === task.id ? "in-progress" : "not-started";
}
function statusLabel(status) { return ({completed:"Completed","in-progress":"In Progress","not-started":"Not Started"})[status]; }
function element(tag,className,text) { const el=document.createElement(tag); if(className)el.className=className; if(text !== undefined)el.textContent=text; return el; }
function renderProgress() {
  const done=completed[activeTrack].length; const total=tracks[activeTrack].length; const percent=done/total*100;
  $("totalTasks").textContent=total; $("completedTasks").textContent=done; $("remainingTasks").textContent=total-done;
  $("progressFraction").textContent=`${done} / ${total} completed`;
  $("progressPercent").textContent=`${Number.isInteger(percent)?percent:percent.toFixed(1)}%`;
  $("progressBar").setAttribute("aria-valuenow",String(percent)); $("progressFill").style.width=percent+"%";
  $("progressNote").textContent=done===total ? "All tasks completed. Great work!" : done===0 ? "Ready to get started" : "Keep building your skills";
  $("internshipStatus").textContent=done===total ? "Completed" : done===0 ? "Ready to Start" : "In Progress";
  const current=taskData().find(t=>!completed[activeTrack].includes(t.id));
  $("currentTitle").textContent=current ? `Task ${current.id}: ${current.title}` : "All tasks complete!";
  $("currentDescription").textContent=current ? current.description : "You finished all eight tasks in this track. Explore another challenge or review your work.";
  $("viewCurrent").disabled=!current; $("viewCurrent").hidden=!current;
  $("welcomeTrack").textContent=(activeTrack==="web" ? "Web Development" : "Data Analytics")+" Intern";
}
function toggleCompleted(task) {
  const list=completed[activeTrack]; const index=list.indexOf(task.id);
  if(index<0){list.push(task.id);$("feedback").textContent=`Task ${task.id} marked completed.`;}
  else { list.splice(index,1); $("feedback").textContent=`Task ${task.id} marked not completed.`; }
  saveProgress(); renderAll();
}
function renderTasks() {
  const data=taskData().filter(t => activeFilter==="all" || statusFor(t)===activeFilter);
  $("taskGrid").replaceChildren(); $("noTasks").hidden=data.length>0;
  $("taskCount").textContent=`${data.length} of 8 tasks`;
  data.forEach(task => {
    const status=statusFor(task); const card=element("article",`intern-task ${status}`);
    const top=element("div","task-top");top.append(element("span","task-num",`TASK ${String(task.id).padStart(2,'0')}`),element("span","status-pill",statusLabel(status)));
    card.append(top,element("h3","",task.title),element("p","",task.description));
    const actions=element("div","task-actions");const view=element("button","view-task","View Task");view.type="button";view.addEventListener("click",()=>openTask(task));
    const mark=element("button","complete-task",status==="completed"?"Undo completion":"Mark as Completed");mark.type="button";mark.addEventListener("click",()=>toggleCompleted(task));
    actions.append(view,mark);card.append(actions);$("taskGrid").append(card);
  });
}
function renderAll(){renderProgress();renderTasks();}
function openTask(task) {
  const body=$("dialogBody");body.replaceChildren();
  body.append(element("p","task-num",`TASK ${String(task.id).padStart(2,'0')} · ${statusLabel(statusFor(task))}`),element("h2","",task.title));
  body.querySelector("h2").id="dialogTitle";
  [{label:"About",text:task.description},{label:"Objective",text:task.objective},{label:"Expected deliverable",text:task.deliverable}].forEach(section=>{
    const p=element("p");p.append(element("strong","",section.label+": "),document.createTextNode(section.text));body.append(p);
  });
  $("taskDialog").showModal();
}
function renderTechnology(key){
  const item=technology[key];$("techTitle").textContent=item.title;$("techDescription").textContent=item.desc;$("techUses").textContent=item.uses;
  $("techLink").href=item.url;$("backendList").replaceChildren();$("backendList").hidden=!item.examples;
  if(item.examples)item.examples.forEach(x=>$("backendList").append(element("span","",x)));
  document.querySelectorAll(".technology-tabs button").forEach(btn=>{
    const selected=btn.dataset.tech===key;btn.setAttribute("aria-selected",String(selected));btn.tabIndex=selected?0:-1;
    if(selected)$("techPanel").setAttribute("aria-labelledby",btn.id);
  });
}
$("trackSelect").addEventListener("change",e=>{activeTrack=e.target.value;activeFilter="all";$("feedback").textContent="";document.querySelectorAll(".filter-btn").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter==="all")));renderAll();});
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;document.querySelectorAll(".filter-btn").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));renderTasks();}));
$("viewCurrent").addEventListener("click",()=>{const current=taskData().find(t=>!completed[activeTrack].includes(t.id));if(current)openTask(current);});
$("closeTaskDialog").addEventListener("click",()=>$("taskDialog").close());$("dialogDone").addEventListener("click",()=>$("taskDialog").close());
$("taskDialog").addEventListener("click",e=>{if(e.target===$("taskDialog"))$("taskDialog").close();});
const tabs=[...document.querySelectorAll(".technology-tabs button")];tabs.forEach((button,index)=>{
  button.addEventListener("click",()=>renderTechnology(button.dataset.tech));
  button.addEventListener("keydown",e=>{const next=e.key==="ArrowDown"||e.key==="ArrowRight"?index+1:e.key==="ArrowUp"||e.key==="ArrowLeft"?index-1:e.key==="Home"?0:e.key==="End"?tabs.length-1:null;if(next!==null){e.preventDefault();const target=tabs[(next+tabs.length)%tabs.length];renderTechnology(target.dataset.tech);target.focus();}});
});
renderTechnology("next");renderAll();
