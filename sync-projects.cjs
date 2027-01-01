// Refresh the offline project data without needing a server or dependencies.
const fs = require("node:fs");
const path = require("node:path");
const file = path.join(__dirname, "index.html");
const html = fs.readFileSync(file, "utf8");
const projects = require("./data/projects.json");
const snapshot = JSON.stringify(projects).replaceAll("<", "\\u003c");
const block = /(<script type="application\/json" id="offline-projects">)[\s\S]*?(<\/script>)/;
if (!block.test(html)) throw new Error("Offline project block missing");
fs.writeFileSync(file, html.replace(block, (_, start, end) => start + snapshot + end));
