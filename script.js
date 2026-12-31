// PORTFOLIO CONTENT — edit the lists below, save, and refresh the page.

// SKILLS — add a quoted skill to an existing list or copy a whole group.
// { title: "New category", skills: ["First skill", "Second skill"] },
const skillGroups = [
    {
        title: "Machine Learning",
        skills: ["PyTorch", "NumPy", "Keras", "scikit-learn", "OpenCV", "ONNX Runtime", "MediaPipe", "EasyOCR", "Gemini API"],
    },
    {
        title: "Data & Analysis",
        skills: ["pandas", "Matplotlib", "Seaborn", "Jupyter", "SQL", "SQLite", "Excel", "Power Platform"],
    },
    {
        title: "Web & Deployment",
        skills: ["FastAPI", "Pydantic", "React", "HTML & CSS", "Docker", "Vercel"],
    },
    {
        title: "Languages & Tools",
        skills: ["Python", "C", "C++", "JavaScript", "TypeScript", "Git", "uv", "Data structures and algorithms"],
    },
];

// JOURNEY — displayed in list order. The date can also be a short subtitle.
// { title: "Role or milestone", date: "Month Year · Organization", description: "What I did." },
const journey = [
    {
        title: "Programming in C",
        date: "Terminal games and simulations",
        description: "I learned pointers, memory management and data structures in C. I used ncurses to build Snake and a projectile simulator that runs at 60 frames per second.",
    },
    {
        title: "Machine learning from scratch",
        date: "2026 · Python and NumPy",
        description: "I implemented five ML algorithms, principal component analysis and a neural network library. Writing the training loops helped me understand how gradients change model weights.",
    },
    {
        title: "Machine Learning Intern",
        date: "December 2026 · InAmigos Foundation · Remote",
        description: "I built and tested a classifier that distinguishes an open palm from a closed fist using webcam images or uploads. I also wrote a guide to machine learning fundamentals and project stages.",
    },
];

// CERTIFICATIONS — use YYYY-MM. The newest appears first automatically.
// { issuer: "Organization", title: "Certificate name", date: "2027-01" },
const certifications = [
    { issuer: "IBM", title: "Deep Learning and Neural Networks with Keras", date: "2026-08" },
    { issuer: "IBM", title: "Machine Learning with Python", date: "2026-07" },
    { issuer: "Microsoft", title: "Power Platform Fundamentals", date: "2026-02" },
    { issuer: "Microsoft Office Specialist", title: "Excel Associate", date: "2025-11" },
];

// --- PROJECT DATA ---
// Add new projects to these arrays to automatically update the portfolio!

const GH = "https://github.com/Raghu-ram12/";

const featuredProjects = [
    { title: "Neural Network from Scratch", image: "images/network.svg",
      alt: "Signals move through two hidden layers toward the output.",
      categories: ["ml", "algorithms"],
      tags: ["Python", "NumPy", "Deep Learning"],
      outcome: "Four optimizers to compare",
      description: "I built dense, convolutional and pooling layers in NumPy. With backpropagation in place, I can compare how each optimizer updates the weights.",
      github: GH + "feed_forward_neural_net", demo: "" },
    { title: "CamThrow · Rock Paper Scissors", image: "images/camthrow.svg",
      alt: "A camera classifies a hand gesture as rock, paper or scissors.",
      categories: ["ml", "vision", "web"],
      tags: ["PyTorch", "CNN", "ONNX Runtime Web"],
      outcome: "94.14% test accuracy on 989 HaGRID images",
      description: "I trained a CNN to recognize hand gestures. The game runs inference in the browser, so camera frames stay on the player’s device.",
      github: GH + "camThrow", demo: "https://camthrow.vercel.app/" },
    { title: "Digit Recognizer", image: "images/digit.svg",
      alt: "A handwritten seven passes through a model that predicts the digit 7.",
      categories: ["ml", "vision", "web"],
      tags: ["Python", "FastAPI", "ONNX"],
      outcome: "Handwritten digits recognized through an API",
      description: "I built a web app that sends a handwritten digit to a FastAPI endpoint. The endpoint runs an ONNX model and returns the predicted digit.",
      github: GH + "DIgit-Recognizer", demo: "https://digit-recognizer-amber.vercel.app/" },
    { title: "Weather Data Analytics", image: "images/weather.svg",
      alt: "Illustrative weather trends for two cities over time.",
      categories: ["ml", "visual"],
      tags: ["Python", "Pandas", "Seaborn"],
      outcome: "Daily weather across 10 Indian cities, 2000–2024",
      description: "I worked in a team of four to analyze daily records, compare city trends in a Jupyter notebook and present our findings together.",
      github: GH + "weather-data-analytics", demo: "" },
    { title: "LeetCode Complexity Insight", image: "images/complexity.svg",
      alt: "A code sample connects to constant, linear and quadratic growth curves.",
      categories: ["web", "algorithms"],
      tags: ["JavaScript", "Chrome Extension", "Gemini API"],
      outcome: "Time and space complexity in plain English",
      description: "I built a Chrome extension to explain the cost of a LeetCode submission. It uses Gemini to describe time and space complexity in plain English.",
      github: GH + "leetcode_complexity_insight", demo: "" },
    { title: "Linear Algebra Visualizer", image: "images/vectors.svg",
      alt: "A square transforms into a skewed parallelogram on a coordinate grid.",
      categories: ["visual"],
      tags: ["Python", "Tkinter"],
      outcome: "Interactive 3D vector transformations",
      description: "To make linear transformations easier to see, I built a Tkinter tool that lets users manipulate 3D vectors and inspect how they change.",
      github: GH + "Linear_Algebra_Visulizer", demo: "" }
];

const moreProjects = [
    { title: "Principal Component Analysis", image: "images/pca.svg",
      alt: "Points projected onto the axis of greatest variance.",
      categories: ["ml", "algorithms"],
      tags: ["Python", "NumPy", "PCA"],
      description: "I implemented PCA in NumPy to explore how to reduce the number of features while retaining variance. A scikit-learn-style interface lets me fit a projection and apply it to new data.",
      github: GH + "principal_component_analysis_scratch", demo: "" },
    { title: "ML Algorithms from Scratch", image: "images/models.svg",
      alt: "A decision boundary separates two groups of sample points.",
      categories: ["ml", "algorithms"],
      tags: ["Python", "NumPy"],
      description: "To understand the math behind predictions and clustering, I implemented linear regression, KNN, a decision tree, K-means and SVM in Python and NumPy.",
      github: GH + "machine_learning_projects", demo: "" },
    { title: "Hand Gesture Classifier", image: "images/palm.svg",
      alt: "Open palm and closed fist, the two classes used by the model.",
      categories: ["ml", "vision"],
      tags: ["Teachable Machine", "Computer Vision"],
      description: "For my InAmigos Foundation internship, I trained a model to distinguish an open palm from a closed fist. I tested it with both webcam input and uploaded images.",
      github: GH + "hand_gesture_classification", demo: "" },
    { title: "Graph Visualizer", image: "images/graph.svg",
      alt: "A traversal branches from the starting vertex to its neighbors.",
      categories: ["algorithms", "visual"],
      tags: ["Python", "pygame-ce"],
      description: "I built a graph editor to compare search strategies. Draw a graph and watch BFS and DFS visit its vertices in different orders.",
      github: GH + "graphVisualizer", demo: "" },
    { title: "Gesture Controlled Volume", image: "images/gesture_volume.svg",
      alt: "The gap between thumb and index finger controls the speaker volume.",
      categories: ["vision"],
      tags: ["Python", "OpenCV", "MediaPipe"],
      description: "I used OpenCV and MediaPipe to control audio without a keyboard. Moving the thumb and index finger apart or together adjusts the volume.",
      github: GH + "open_cv_projects", demo: "demo_videos/volume_control_demo.mp4" },
    { title: "Projectile Motion Simulator", image: "images/projectile.svg",
      alt: "A parabolic flight path with the launch angle and peak height marked.",
      categories: ["visual"],
      tags: ["C", "ncurses"],
      description: "I built a C and ncurses simulator to show how launch conditions affect flight. Enter a speed and angle to watch the projectile trace its path in the terminal.",
      github: GH + "simulations", demo: "demo_videos/projectile_demo.mp4" }
];

// --- DISPLAY LOGIC — no edits needed when adding items above. ---
function renderProfile() {
    function element(tag, className, ...children) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        node.append(...children);
        return node;
    }

    const groups = skillGroups.map(({ title, skills }) =>
        element("div", "skill-category glass-card",
            element("h3", "", title),
            element("div", "badges", ...skills.map(skill => element("span", "badge", skill)))
        )
    );
    document.querySelector(".skills-layout").replaceChildren(...groups);

    const milestones = journey.map(({ title, date, description }) =>
        element("div", "timeline-item",
            element("div", "timeline-dot"),
            element("div", "timeline-content glass-card",
                element("h3", "", title),
                element("span", "date", date),
                element("p", "", description)
            )
        )
    );
    document.querySelector(".timeline").replaceChildren(...milestones);

    const month = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
    const credentials = [...certifications]
        .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
        .map(({ issuer, title, date }) => {
            const item = element("li", "", `${issuer} · ${title}`);
            if (/^\d{4}-(0[1-9]|1[0-2])$/.test(date)) {
                const time = element("time", "", month.format(new Date(date + "-01")));
                time.dateTime = date;
                item.append(" ", time);
            } else if (date) {
                item.append(element("span", "", date));
            }
            return item;
        });
    document.querySelector(".credentials").replaceChildren(...credentials);
}
renderProfile();

function projectCard(project) {
    const { title, image, alt, description, tags, github, demo } = project;
    const demoLabel = demo.endsWith(".mp4") ? "Video demo" : "Live demo";
    function link(url, label) {
        return `<a href="${url}" aria-label="${label} for ${title}" target="_blank" rel="noopener">
            ${label} <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 18 18 6M6 6h12v12"/></svg></a>`;
    }
    return `<article class="project-card glass-card">
        <img src="${image}" alt="${alt}" loading="lazy" decoding="async">
        <div class="card-content">
            <h3>${title}</h3>
            <div class="project-tags">${tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
            ${project.outcome ? `<strong class="outcome">${project.outcome}</strong>` : ""}
            <p>${description}</p>
            <div class="project-links">
                ${link(github, "GitHub code")}
                ${demo ? link(demo, demoLabel) : ""}
            </div>
        </div>
    </article>`;
}

const featuredGrid = document.querySelector("#featured-projects-container");
const moreGrid = document.querySelector("#more-projects-container");
const moreHeading = document.querySelector("#projects .sub-heading");
const filters = document.querySelector("#project-filters");
const count = document.querySelector("#project-count");

function showProjects(category) {
    const all = category === "all";
    // Combine matches in one grid so a category never leaves a half-empty group.
    const matches = all ? featuredProjects : [...featuredProjects, ...moreProjects]
        .filter(project => project.categories?.includes(category));
    featuredGrid.innerHTML = matches.map(projectCard).join("");
    moreGrid.innerHTML = all ? moreProjects.map(projectCard).join("") : "";
    moreGrid.hidden = moreHeading.hidden = !all;
    document.querySelector("#projects > h2").textContent = all ? "Featured Work" : "Projects";
    const total = matches.length + (all ? moreProjects.length : 0);
    count.textContent = total + (total === 1 ? " project" : " projects");
    for (const button of filters.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button.value === category));
    }
}
showProjects("all");
filters.hidden = false;
filters.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button && button.getAttribute("aria-pressed") !== "true") showProjects(button.value);
});

const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("li a")];
const sections = links.map(link => document.querySelector(link.hash));

document.addEventListener("click", event => {
    // Let the browser own fragment history, focus and header offsets. Only
    // animate short trips to a neighboring section, never the whole page.
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        event.altKey || event.shiftKey || document.body.classList.contains("motion-paused")) return;
    const target = sections.find(section => section.id === anchor.hash.slice(1));
    if (!target) return;
    const distance = Math.abs(target.getBoundingClientRect().top - nav.offsetHeight);
    if (distance <= Math.min(innerHeight * .85, 680) && !anchor.matches(".skip")) {
        const root = document.documentElement;
        root.classList.add("nearby");
        requestAnimationFrame(() => root.classList.remove("nearby"));
    }
});

let currentLink;
function updateNavigation() {
    const threshold = nav.offsetHeight + 8;
    let index = 0;
    sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= threshold) index = i;
    });
    // Short final sections may share the same bottom scroll position.
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
        const target = links.findIndex(link => link.hash === location.hash);
        index = target >= 0 && sections[target].getBoundingClientRect().top >= threshold - 10
            ? target : links.length - 1;
    }
    if (currentLink === links[index]) return;
    currentLink?.removeAttribute("aria-current");
    currentLink = links[index];
    currentLink.setAttribute("aria-current", "location");
}
["scroll", "resize", "hashchange", "load"].forEach(type => window.addEventListener(type, updateNavigation));
updateNavigation();

// Bot commits do not rebuild branch-based GitHub Pages sites. Read the
// latest saved score from the repository on Pages, or locally in preview.
async function loadLeetCodeRating() {
    const output = document.querySelector("#leetcode-rating");
    const source = location.hostname === "raghu-ram12.github.io"
        ? "https://raw.githubusercontent.com/Raghu-ram12/Raghu-ram12.github.io/main/leetcode.json"
        : "./leetcode.json";
    try {
        const response = await fetch(source, { credentials: "omit", signal: AbortSignal.timeout(6000) });
        if (!response.ok) return;
        const { rating } = await response.json();
        if (Number.isSafeInteger(rating) && rating > 0) output.textContent = String(rating);
    } catch {
        // The HTML already contains a fallback for offline or blocked requests.
    }
}
window.addEventListener("load", loadLeetCodeRating, { once: true });

// Use viewport coordinates so feedback stays at the click during anchor scrolling.
const clickEffects = matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
document.addEventListener("click", event => {
    if (!clickEffects.matches || !event.detail || event.pointerType === "touch" ||
        event.target.closest("#motion") || document.body.classList.contains("motion-paused")) return;

    const pulse = document.createElement("span");
    pulse.className = "click-pulse";
    pulse.setAttribute("aria-hidden", "true");
    pulse.style.left = event.clientX + "px";
    pulse.style.top = event.clientY + "px";
    pulse.innerHTML = `<svg viewBox="0 0 52 52">
        <circle cx="26" cy="26" r="15"/>
        <path d="M26 2v5m0 38v5M2 26h5m38 0h5M9 9l4 4m26 26 4 4M9 43l4-4m26-26 4-4"/>
    </svg>`;
    document.body.append(pulse);
    setTimeout(() => pulse.remove(), 400);
});
