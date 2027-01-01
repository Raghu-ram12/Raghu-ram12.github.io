// Each section keeps its HTML fallback until its own data is ready.
async function loadContent(name, render, fallback) {
    if (location.protocol === "file:") return fallback?.();
    try {
        const response = await fetch(`data/${name}.json`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        // An anchor may already be in view when cards replace the shorter fallback.
        const target = document.querySelector("section:target");
        const aligned = target && scrollY > 0 &&
            (Math.abs(target.getBoundingClientRect().top - nav.offsetHeight) < 2 ||
             (target.getBoundingClientRect().top >= nav.offsetHeight &&
              scrollY + innerHeight >= document.documentElement.scrollHeight - 2));
        render(data);
        if (aligned) target.scrollIntoView({ behavior: "instant" });
    } catch (error) {
        console.warn(`Using offline fallback for ${name}.`, error);
        fallback?.();
    }
}

function element(tag, className, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
}

function renderSkills(skillGroups) {
    const groups = skillGroups.map(({ title, skills }) =>
        element("div", "skill-category glass-card",
            element("h3", "", title),
            element("div", "badges", ...skills.map(skill => element("span", "badge", skill)))
        )
    );
    document.querySelector(".skills-layout").replaceChildren(...groups);
}

function renderJourney(journey) {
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
}

function renderCertifications(certifications) {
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

function projectCard({ title, image, alt, description, tags, github, demo, outcome }) {
    function link(url, label) {
        const anchor = element("a", "", label);
        const destination = new URL(url, document.baseURI);
        const localVideo = location.protocol === "file:" && /^demo_videos\/[\w.-]+\.mp4$/i.test(url);
        if (!localVideo && !["https:", "http:"].includes(destination.protocol)) throw new Error("Invalid project URL");
        anchor.href = destination.href;
        anchor.target = "_blank";
        anchor.rel = "noopener";
        anchor.setAttribute("aria-label", `${label} for ${title}`);
        anchor.insertAdjacentHTML("beforeend", '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 18 18 6M6 6h12v12"/></svg>');
        return anchor;
    }

    const artwork = element("img");
    artwork.loading = "lazy";
    artwork.decoding = "async";
    artwork.alt = alt;
    artwork.src = image;
    const content = element("div", "card-content", element("h3", "", title));
    if (outcome) content.append(element("strong", "outcome", outcome));
    const actions = element("div", "project-links", link(github, "GitHub code"));
    if (demo) actions.append(link(demo, demo.endsWith(".mp4") ? "Video demo" : "Live demo"));
    content.append(
        element("div", "project-tags", ...tags.map(tag => element("span", "tag", tag))),
        element("p", "", description),
        actions
    );
    return element("article", "project-card glass-card", artwork, content);
}

function renderProjects({ topics, featured, more }) {
    const projects = [...featured, ...more];
    const cards = new Map(projects.map(project => [project, projectCard(project)]));
    const featuredGrid = document.querySelector("#featured-projects-container");
    const moreGrid = document.querySelector("#more-projects-container");
    const disclosure = document.querySelector("#all-projects");
    const filters = document.querySelector("#project-filters");
    const count = document.querySelector("#project-count");

    const group = filters.querySelector('[role="group"]');
    for (const [value, label] of Object.entries(topics)) {
        const button = element("button", "", label);
        button.type = "button";
        button.value = value;
        group.append(button);
    }

    function updateProjectCount() {
        const shown = featuredGrid.childElementCount;
        const total = disclosure.hidden ? shown : projects.length;
        const prefix = !disclosure.hidden && !disclosure.open ? shown + " of " : "";
        count.textContent = prefix + total + (total === 1 ? " project" : " projects");
    }
    // Keep the native summary available as the no-JavaScript fallback.
    const expandProjects = disclosure.querySelector("summary");
    const collapseProjects = disclosure.querySelector("button");
    collapseProjects.hidden = false;
    disclosure.addEventListener("toggle", () => {
        updateProjectCount();
        if (disclosure.open) moreGrid.focus({ preventScroll: true });
    });
    collapseProjects.addEventListener("click", () => {
        disclosure.open = false;
        expandProjects.focus({ preventScroll: true });
        expandProjects.scrollIntoView({ block: "center", behavior: "instant" });
    });

    function showProjects(category) {
        const all = category === "all";
        // Combine matches in one grid so a category never leaves a half-empty group.
        const matches = all ? featured : projects.filter(project => project.categories.includes(category));
        featuredGrid.replaceChildren(...matches.map(project => cards.get(project)));
        moreGrid.replaceChildren(...(all ? more : []).map(project => cards.get(project)));
        disclosure.hidden = !all || !more.length;
        if (!all) disclosure.open = false;
        document.querySelector("#projects > h2").textContent = all ? "Featured Work" : "Projects";
        updateProjectCount();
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
}

const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("li a")];
const sections = links.map(link => document.querySelector(link.hash));

loadContent("projects", renderProjects, () => {
    renderProjects(JSON.parse(document.querySelector("#offline-projects").textContent));
});
loadContent("skills", renderSkills);
loadContent("journey", renderJourney);
loadContent("certifications", renderCertifications);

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
    const range = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0;
    let index = 0;
    sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= threshold) index = i;
    });
    // Short final sections may share the same bottom scroll position.
    if (scrollY >= range - 2) {
        const target = links.findIndex(link => link.hash === location.hash);
        index = target >= 0 && sections[target].getBoundingClientRect().top >= threshold - 10
            ? target : links.length - 1;
    }
    nav.style.setProperty("--page-progress", progress);
    if (currentLink === links[index]) return;
    currentLink?.removeAttribute("aria-current");
    currentLink = links[index];
    currentLink.setAttribute("aria-current", "location");
}
["scroll", "resize", "hashchange", "load"].forEach(type => window.addEventListener(type, updateNavigation));
// Filtering and expanding projects change the scroll range even when the reader stays still.
if ("ResizeObserver" in window) new ResizeObserver(updateNavigation).observe(document.body);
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
