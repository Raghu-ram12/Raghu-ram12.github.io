 // --- PROJECT DATA ---
// Add new projects to these arrays to automatically update the portfolio!

const GH = "https://github.com/Raghu-ram12/";

const featuredProjects = [

    { title: "docScreen.ai", image: "images/screen.svg",
      alt: "An ID passes through text, tampering and face checks to produce a risk score.",
      tags: ["Python", "FastAPI", "OpenCV", "OCR"],
      description: "To help reviewers flag suspicious IDs, I built a FastAPI screening MVP. It combines OCR, tampering checks and face verification into a risk score.",
      github: GH + "docScreen.ai", demo: "https://doc-screen-ai.vercel.app" },
    { title: "Neural Network from Scratch", image: "images/network.svg",
      alt: "Signals move through two hidden layers toward the output.",
      tags: ["Python", "NumPy", "Deep Learning"],
      description: "To see how a network learns, I built dense and convolutional layers in NumPy. I can trace backpropagation and compare how several optimizers update the weights.",
      github: GH + "feed_forward_neural_net", demo: "" },
    { title: "LeetCode Complexity Insight", image: "images/complexity.svg",
      alt: "A code sample connects to constant, linear and quadratic growth curves.",
      tags: ["JavaScript", "Chrome Extension", "Gemini API"],
      description: "I built a Chrome extension to explain the cost of a LeetCode submission. It uses Gemini to describe time and space complexity in plain English.",
      github: GH + "leetcode_complexity_insight", demo: "" },
    { title: "SafeWord Web", image: "images/safe.svg",
      alt: "Two phones show matching verification words.",
      tags: ["React", "TypeScript", "PWA"],
      description: "I built a web app to help families check suspicious calls. Rotating safe-word pairs let callers verify one another even when a scammer clones a familiar voice.",
      github: GH + "safeword", demo: "https://safeword-rho.vercel.app" }

];

const moreProjects = [
    { title: "Linear Algebra Visualizer", image: "images/vectors.svg",
      alt: "A square transforms into a skewed parallelogram on a coordinate grid.",
      tags: ["Python", "Tkinter"],
      description: "To make linear transformations easier to see, I built a Tkinter tool that lets users manipulate 3D vectors and inspect how they change.",
      github: GH + "Linear_Algebra_Visulizer", demo: "" },
    { title: "Graph Visualizer", image: "images/graph.svg",
      alt: "A traversal branches from the starting vertex to its neighbors.",
      tags: ["Python", "pygame-ce"],
      description: "I built a graph editor to compare search strategies. Draw a graph and watch BFS and DFS visit its vertices in different orders.",
      github: GH + "graphVisualizer", demo: "" },
    { title: "Weather Data Analytics", image: "images/weather.svg",
      alt: "Illustrative weather trends for two cities over time.",
      tags: ["Python", "Pandas", "Seaborn"],
      description: "My team and I explored how daily weather varied across Indian cities from 2000 to 2024. We used Pandas and Seaborn to compare patterns across cities.",
      github: GH + "weather-data-analytics", demo: "" },
    { title: "ML Algorithms from Scratch", image: "images/models.svg",
      alt: "A decision boundary separates two groups of sample points.",
      tags: ["Python", "NumPy"],
      description: "To understand the math behind predictions and clustering, I implemented linear regression, KNN, a decision tree, K-means and SVM in Python and NumPy.",
      github: GH + "machine_learning_projects", demo: "" },
    { title: "Gesture Controlled Volume", image: "images/gesture_volume.png",
      alt: "Hand landmarks and a line measuring finger separation.",
      tags: ["Python", "OpenCV", "MediaPipe"],
      description: "I used OpenCV and MediaPipe to control audio without a keyboard. Moving the thumb and index finger apart or together adjusts the volume.",
      github: GH + "open_cv_projects", demo: "demo_videos/volume_control_demo.mp4" },
    { title: "Projectile Motion Simulator", image: "images/projectile.png",
      alt: "Terminal plot of a projectile’s curved flight path.",
      tags: ["C", "ncurses"],
      description: "I built a C and ncurses simulator to show how launch conditions affect flight. Enter a speed and angle to watch the projectile trace its path in the terminal.",
      github: GH + "simulations", demo: "demo_videos/projectile_demo.mp4" }
];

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
            <p>${description}</p>
            <div class="project-links">
                ${link(github, "GitHub code")}
                ${demo ? link(demo, demoLabel) : ""}
            </div>
        </div>
    </article>`;
}

document.querySelector("#featured-projects-container").innerHTML = featuredProjects.map(projectCard).join("");
document.querySelector("#more-projects-container").innerHTML = moreProjects.map(projectCard).join("");

const menu = document.querySelector("#menu-toggle");
const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("li a")];
const sections = links.map(link => document.querySelector(link.hash));
menu.hidden = false;
const closeMenu = () => menu.setAttribute("aria-expanded", "false");
menu.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
    if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("focusin", event => {
    if (!nav.contains(event.target)) closeMenu();
});
nav.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menu.focus();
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
