TECHBRIDGE TASK 6 - INTEGRATION GUIDE

Add dashboard.html, dashboard.css, dashboard.js to the SAME folder as your existing index.html, challenge-hub.html, style.css and script.js. Keep your existing images/ folder.

The new page imports the shared style.css and script.js. Do not overwrite them.

TO LINK FROM YOUR EXISTING PAGES
1. In the existing Internship dropdown's .nav-submenu, add:
   <a href="dashboard.html">Intern Dashboard</a>
2. Place this link in each page's .footer-nav as well:
   <a href="dashboard.html">Intern Dashboard</a>
3. If a page has no Internship dropdown yet, use the same dropdown markup as dashboard.html and add nav-dropdown styling to the shared style.css (copy those rules from dashboard.css, including its mobile media query). Do not add another top-level header item.
4. The Dashboard links to challenge-hub.html; both must be published in the same directory.

DEMO NOTES
- Sample name: Alex. Change it in dashboard.html at #internName.
- The tasks are example briefs, not official assignments. Edit arrays in dashboard.js to match your actual eight track-specific internship tasks.
- Current task = earliest incomplete task. Completing a task updates progress and auto-selects next unfinished task.
- Each track saves its own progress in browser localStorage. This is a browser-only demo without authentication or cross-device syncing.
- Clear localStorage key techbridge-dashboard-progress-v1 in browser developer tools to restore a clean demo.
- This package includes only the NEW Task 6 files, not your existing website assets.

TEST BEFORE SUBMISSION
- View all eight tasks for both tracks.
- Mark tasks complete and undo; check percentage, counts, bar and current task.
- Test all four filters and the empty state.
- Open/close several task details, try Escape and backdrop.
- Switch all four technology tabs and activate Learn more links.
- Refresh to check saved progress.
- Test navigation and sizes 320px/mobile, tablet, desktop, light/dark.
- Verify the deployed dashboard.html and challenge-hub.html URLs.

TECH REFERENCES
Next.js: https://nextjs.org/docs
Vue.js: https://vuejs.org/guide/introduction.html
Angular: https://angular.dev/overview
Node.js: https://nodejs.org/en/learn
Express: https://expressjs.com/
Django: https://docs.djangoproject.com/
