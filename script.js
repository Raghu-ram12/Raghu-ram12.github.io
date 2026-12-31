 // --- PROJECT DATA ---
// Add new projects to these arrays to automatically update the portfolio!

const GH = "https://github.com/Raghu-ram12/";

const featuredProjects = [
    { title: "Neural Network from Scratch", image: "images/network.svg",
      alt: "Signals move through two hidden layers toward the output.",
      tags: ["Python", "NumPy", "Deep Learning"],
      description: "I built a NumPy library with dense, convolutional and pooling layers. It supports backpropagation and four optimizers so I can compare how they update weights.",
      github: GH + "feed_forward_neural_net", demo: "" },
    { title: "CamThrow · Rock Paper Scissors", image: "images/camthrow.svg",
      alt: "A camera classifies a hand gesture as rock, paper or scissors.",
      tags: ["PyTorch", "CNN", "ONNX Runtime Web"],
      description: "I trained a CNN that achieved 94.14% test accuracy on 989 HaGRID images. The game runs inference in the browser, so camera frames stay on the player’s device.",
      github: GH + "camThrow", demo: "https://camthrow.vercel.app/" },
    { title: "Digit Recognizer", image: "images/digit.svg",
      alt: "A handwritten seven passes through a model that predicts the digit 7.",
      tags: ["Python", "FastAPI", "ONNX"],
      description: "I built a web app that sends a handwritten digit to a FastAPI endpoint. The endpoint runs an ONNX model and returns the predicted digit.",
      github: GH + "DIgit-Recognizer", demo: "https://digit-recognizer-amber.vercel.app/" },
    { title: "Weather Data Analytics", image: "images/weather.svg",
      alt: "Illustrative weather trends for two cities over time.",
      tags: ["Python", "Pandas", "Seaborn"],
      description: "In a team of four, I analyzed daily weather records from 10 Indian cities between 2000 and 2024. We compared city trends in a Jupyter notebook and presented our findings together.",
      github: GH + "weather-data-analytics", demo: "" },
    { title: "LeetCode Complexity Insight", image: "images/complexity.svg",
      alt: "A code sample connects to constant, linear and quadratic growth curves.",
      tags: ["JavaScript", "Chrome Extension", "Gemini API"],
      description: "I built a Chrome extension to explain the cost of a LeetCode submission. It uses Gemini to describe time and space complexity in plain English.",
      github: GH + "leetcode_complexity_insight", demo: "" },
    { title: "Linear Algebra Visualizer", image: "images/vectors.svg",
      alt: "A square transforms into a skewed parallelogram on a coordinate grid.",
      tags: ["Python", "Tkinter"],
      description: "To make linear transformations easier to see, I built a Tkinter tool that lets users manipulate 3D vectors and inspect how they change.",
      github: GH + "Linear_Algebra_Visulizer", demo: "" }
];

const moreProjects = [
    { title: "Principal Component Analysis", image: "images/pca.svg",
      alt: "Points projected onto the axis of greatest variance.",
      tags: ["Python", "NumPy", "PCA"],
      description: "I implemented PCA in NumPy to explore how to reduce the number of features while retaining variance. A scikit-learn-style interface lets me fit a projection and apply it to new data.",
      github: GH + "principal_component_analysis_scratch", demo: "" },
    { title: "ML Algorithms from Scratch", image: "images/models.svg",
      alt: "A decision boundary separates two groups of sample points.",
      tags: ["Python", "NumPy"],
      description: "To understand the math behind predictions and clustering, I implemented linear regression, KNN, a decision tree, K-means and SVM in Python and NumPy.",
      github: GH + "machine_learning_projects", demo: "" },
    { title: "Hand Gesture Classifier", image: "images/palm.svg",
      alt: "Open palm and closed fist, the two classes used by the model.",
      tags: ["Teachable Machine", "Computer Vision"],
      description: "For my InAmigos Foundation internship, I trained a model to distinguish an open palm from a closed fist. I tested it with both webcam input and uploaded images.",
      github: GH + "hand_gesture_classification", demo: "" },
    { title: "Graph Visualizer", image: "images/graph.svg",
      alt: "A traversal branches from the starting vertex to its neighbors.",
      tags: ["Python", "pygame-ce"],
      description: "I built a graph editor to compare search strategies. Draw a graph and watch BFS and DFS visit its vertices in different orders.",
      github: GH + "graphVisualizer", demo: "" },
    { title: "Gesture Controlled Volume", image: "images/gesture_volume.svg",
      alt: "The gap between thumb and index finger controls the speaker volume.",
      tags: ["Python", "OpenCV", "MediaPipe"],
      description: "I used OpenCV and MediaPipe to control audio without a keyboard. Moving the thumb and index finger apart or together adjusts the volume.",
      github: GH + "open_cv_projects", demo: "demo_videos/volume_control_demo.mp4" },
    { title: "Projectile Motion Simulator", image: "images/projectile.svg",
      alt: "A parabolic flight path with the launch angle and peak height marked.",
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
