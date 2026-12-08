// --- PROJECT DATA ---
// Add new projects to these arrays to automatically update the portfolio!

const GH = "https://github.com/Raghu-ram12/"; 

const featuredProjects = [ 

    { title: "docScreen.ai", image: "images/logo.png", tags: ["Python", "FastAPI", "OpenCV", "OCR"],
      description: "Identity document screening MVP with OCR, tampering checks, face verification and risk scoring.",
      github: GH + "docScreen.ai", demo: "https://doc-screen-ai.vercel.app" },
    { title: "Neural Network from Scratch", image: "images/logo.png", tags: ["Python", "NumPy", "Deep Learning"],
      description: "Dense and convolutional layers, backpropagation and several optimizers, written in NumPy.",
      github: GH + "feed_forward_neural_net", demo: "" },
    { title: "LeetCode Complexity Insight", image: "images/logo.png", tags: ["JavaScript", "Chrome Extension", "Gemini API"],
      description: "Explains the time and space complexity of LeetCode submissions in plain English.",
      github: GH + "leetcode_complexity_insight", demo: "" },
    { title: "SafeWord Web", image: "images/logo.png", tags: ["React", "TypeScript", "PWA"],
      description: "Rotating safe-word pairs that help families spot voice-clone scam calls.",
      github: GH + "safeword", demo: "https://safeword-rho.vercel.app" } 
      
];

const moreProjects = [
    { title: "Linear Algebra Visualizer", image: "images/logo.png", tags: ["Python", "Tkinter"],
      description: "Interactive 3D vectors and linear transformations.",
      github: GH + "Linear_Algebra_Visulizer", demo: "" },
    { title: "Graph Visualizer", image: "images/logo.png", tags: ["Python", "pygame-ce"],
      description: "Animated BFS and DFS on graphs you draw.",
      github: GH + "graphVisualizer", demo: "" },
    { title: "Weather Data Analytics", image: "images/logo.png", tags: ["Python", "Pandas", "Seaborn"],
      description: "Group project exploring daily weather in Indian cities, 2000 to 2024.",
      github: GH + "weather-data-analytics", demo: "" },
    { title: "ML Algorithms from Scratch", image: "images/logo.png", tags: ["Python", "NumPy"],
      description: "Linear regression, KNN, decision tree, K-means and SVM.",
      github: GH + "machine_learning_projects", demo: "" },
    { title: "Gesture Controlled Volume", image: "images/gesture_volume.png", tags: ["Python", "OpenCV", "MediaPipe"],
      description: "Adjusts volume using the gap between thumb and index finger.",
      github: GH + "open_cv_projects", demo: "demo_videos/volume_control_demo.mp4" },
    { title: "Projectile Motion Simulator", image: "images/projectile.png", tags: ["C", "ncurses"],
      description: "Earlier work: terminal animation of projectile trajectories.",
      github: GH + "simulations", demo: "demo_videos/projectile_demo.mp4" }
]; 

// --- RENDER PROJECTS ---
function renderProjects() {
    const featuredContainer = document.getElementById('featured-projects-container');
    const moreContainer = document.getElementById('more-projects-container');

    if (featuredContainer) {
        let featuredHTML = '';
        featuredProjects.forEach((proj, index) => {
            const isReverse = index % 2 !== 0 ? 'reverse' : '';
            const tagsHTML = proj.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            const demoLink = proj.demo ? `<a href="${proj.demo}"><i class="fas fa-video"></i> Demo</a>` : '';
            
            featuredHTML += `
                <div class="featured-project-alt ${isReverse}">
                    <div class="project-image">
                        <img src="${proj.image}" alt="${proj.title}" loading="lazy">
                    </div>
                    <div class="project-info glass-card">
                        <h3>${proj.title}</h3>
                        <div class="project-tags">
                            ${tagsHTML}
                        </div>
                        <p>${proj.description}</p>
                        <div class="project-links">
                            <a href="${proj.github}" target="_blank"><i class="fab fa-github"></i> Code</a>
                            ${demoLink}
                        </div>
                    </div>
                </div>
            `;
        });
        featuredContainer.innerHTML = featuredHTML;
    }

    if (moreContainer) {
        let moreHTML = '';
        moreProjects.forEach(proj => {
            const tagsHTML = proj.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            const demoLink = proj.demo ? `<a href="${proj.demo}"><i class="fas fa-video"></i> Demo</a>` : '';
            
            moreHTML += `
                <div class="project-card glass-card">
                    <img src="${proj.image}" alt="${proj.title}" loading="lazy">
                    <div class="card-content">
                        <h3>${proj.title}</h3>
                        <div class="project-tags">${tagsHTML}</div>
                        <p>${proj.description}</p>
                        <div class="project-links">
                            <a href="${proj.github}" target="_blank"><i class="fab fa-github"></i> Code</a>
                            ${demoLink}
                        </div>
                    </div>
                </div>
            `;
        });
        moreContainer.innerHTML = moreHTML;
    }
}

// Call render before setting up observers
renderProjects();

// --- EXISTING SCROLL AND ANIMATION LOGIC ---

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
            // Close mobile menu if open
            const navLinks = document.querySelector('.nav-links');
            if (navLinks.style.display === 'flex' || navLinks.classList.contains('active')) {
                navLinks.style.display = 'none';
                navLinks.classList.remove('active');
            }
        }
    });
});

// Mobile menu toggle with smooth animation
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navLinks.style.display = navLinks.classList.contains('active') ? 'flex' : 'none';
    menuToggle.classList.toggle('active');
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project cards and skill categories for animation
document.querySelectorAll('.project-card, .skill-category, .about-text, .featured-project-alt, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Navbar scroll effect
let lastScrollTop = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down
        navbar.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
    } else {
        // Scrolling up
        navbar.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Add active state to nav links based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});
