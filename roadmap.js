const trackButtons = document.querySelectorAll(".track-button");
const currentTrackName = document.getElementById("currentTrackName");
const currentTrackNote = document.getElementById("currentTrackNote");
const dayPath = document.getElementById("dayPath");
const taskList = document.getElementById("taskList");

const dataAnalyticsTasks = [
  {
    number: 1,
    title: "Data Cleaning Basics",
    day: 1,
    description: "Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.",
    difficulty: "Beginner"
  },
  {
    number: 2,
    title: "Formulas & Pivot Tables",
    day: 4,
    description: "Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.",
    difficulty: "Beginner"
  },
  {
    number: 3,
    title: "Data Visualization",
    day: 8,
    description: "Create charts and a simple dashboard that communicate useful insights from a dataset.",
    difficulty: "Beginner → Intermediate"
  },
  {
    number: 4,
    title: "Introduction to SQL",
    day: 11,
    description: "Practice basic SQL queries and use them to answer real-world questions about data.",
    difficulty: "Beginner → Intermediate"
  },
  {
    number: 5,
    title: "SQL Joins & Aggregations",
    day: 15,
    description: "Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables.",
    difficulty: "Intermediate"
  },
  {
    number: 6,
    title: "Lookup Functions & Data Wrangling",
    day: 19,
    description: "Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.",
    difficulty: "Intermediate"
  },
  {
    number: 7,
    title: "Mini Analysis Project",
    day: 22,
    description: "Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.",
    difficulty: "Intermediate"
  },
  {
    number: 8,
    title: "Capstone Project",
    day: 26,
    description: "Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.",
    difficulty: "Intermediate"
  }
];

const webDevelopmentTasks = [
  {
    number: 1,
    title: "Build the TechBridge Homepage",
    day: 1,
    description: "Create the first version of the TechBridge website using HTML and CSS.",
    difficulty: "Beginner"
  },
  {
    number: 2,
    title: "Build the TechBridge Programs Experience",
    day: 4,
    description: "Create a Programs experience presenting TechBridge's available learning programs.",
    difficulty: "Beginner"
  },
  {
    number: 3,
    title: "Build the Internship Tasks Experience",
    day: 8,
    description: "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.",
    difficulty: "Beginner → Intermediate"
  },
  {
    number: 4,
    title: "Build an Interactive Internship Roadmap",
    day: 11,
    description: "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.",
    difficulty: "Beginner → Intermediate"
  },
  {
    number: 5,
    title: "Build the Intern Registration Experience",
    day: 15,
    description: "Create a professional registration and onboarding interface for TechBridge interns.",
    difficulty: "Intermediate"
  },
  {
    number: 6,
    title: "Build the Task Submission System",
    day: 19,
    description: "Create an interface through which interns can prepare and submit their task work.",
    difficulty: "Intermediate"
  },
  {
    number: 7,
    title: "Build the Intern Dashboard",
    day: 22,
    description: "Create a dashboard where an intern can view their profile, progress, tasks and submissions.",
    difficulty: "Intermediate"
  },
  {
    number: 8,
    title: "Build the Complete TechBridge Internship Platform",
    day: 26,
    description: "Combine the different components created during the internship into a complete TechBridge platform.",
    difficulty: "Intermediate"
  }
];

let currentTrack = "data-analytics";

function getTasks(track) {
  if (track === "data-analytics") {
    return dataAnalyticsTasks;
  } else {
    return webDevelopmentTasks;
  }
}

function getTrackName(track) {
  if (track === "data-analytics") {
    return "Data Analytics";
  } else {
    return "Web Development";
  }
}

function getLevel(difficulty) {
  if (difficulty === "Beginner") {
    return 1;
  } else if (difficulty === "Intermediate") {
    return 3;
  } else {
    return 2;
  }
}

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

function renderDayPath(tasks) {
  let html = "";

  tasks.forEach(function (task) {
    html += `
      <li class="day-stop">
        <i></i>
        <span>Day ${task.day}</span>
      </li>
    `;
  });

  dayPath.innerHTML = html;
}

function renderTasks(tasks) {
  let html = "";

  tasks.forEach(function (task) {
    html += `
      <article class="task">
        <span class="task-day">Day ${task.day}</span>

        <div class="task-card">
          <div class="task-card-top">
            <span class="task-number">Task ${formatNumber(task.number)}</span>

            <span class="task-level">
              <span class="meter" data-level="${getLevel(task.difficulty)}"><i></i><i></i><i></i></span>
              ${task.difficulty}
            </span>
          </div>

          <h3>${task.title}</h3>
          <p>${task.description}</p>
        </div>
      </article>
    `;
  });

  taskList.innerHTML = html;
}

function updateButtons(track) {
  trackButtons.forEach(function (button) {
    if (button.dataset.track === track) {
      button.setAttribute("aria-pressed", "true");
    } else {
      button.setAttribute("aria-pressed", "false");
    }
  });
}

function showTrack(track) {
  currentTrack = track;

  const tasks = getTasks(currentTrack);
  const lastDay = tasks[tasks.length - 1].day;

  currentTrackName.textContent = getTrackName(currentTrack);
  currentTrackNote.textContent = `${tasks.length} tasks, from Day ${tasks[0].day} to Day ${lastDay}`;

  updateButtons(currentTrack);
  renderDayPath(tasks);
  renderTasks(tasks);

  taskList.classList.remove("is-changing");
  void taskList.offsetWidth;
  taskList.classList.add("is-changing");
}

trackButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    showTrack(button.dataset.track);
  });
});

showTrack(currentTrack);