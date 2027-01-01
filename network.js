// Project a sparse 3D graph onto a transparent canvas. All units use a 600px square.
(() => {
    const canvas = document.querySelector(".scene canvas");
    const ctx = canvas.getContext?.("2d");
    if (!ctx) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const limited = navigator.connection?.saveData || navigator.hardwareConcurrency <= 2;
    const tau = Math.PI * 2;
    let seed = 42;
    function random() {
        seed = seed * 16807 % 2147483647;
        return seed / 2147483647;
    }

    // Spread points over a perturbed spherical shell with a few internal junctions.
    const points = Array.from({ length: 96 }, (_, i) => {
        const radius = i < 78 ? 176 + random() * 40 : 65 + random() * 65;
        const y = 1 - 2 * (i < 78 ? (i + .5) / 78 : random());
        const angle = i * 2.4 + random() * .24;
        const ring = radius * Math.sqrt(1 - y * y);
        return {
            x: ring * Math.cos(angle), y: radius * y, z: ring * Math.sin(angle),
            size: 1.6 + random() ** 2 * 5.8
        };
    });
    const edges = [];
    points.forEach((a, i) => {
        for (const b of points.slice(0, i)) {
            const distance = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
            if (distance < 143) edges.push({ a, b, opacity: (170 - distance) / 105 });
        }
    });

    function drawHero(time, pointerX, pointerY) {
        const angle = .3 + time * .12;
        const pan = pointerX;
        const tilt = .61 + pointerY + .12 * Math.sin(time * .45);
        ctx.clearRect(0, 0, 600, 600);
        const cos = Math.cos(angle + pan), sin = Math.sin(angle + pan);
        const ct = Math.cos(tilt), st = Math.sin(tilt);
        for (const p of points) {
            const x = p.x * cos - p.z * sin;
            const z = p.x * sin + p.z * cos;
            const depth = z * ct + p.y * st;
            const scale = 800 / (800 - depth);
            p.u = 300 + x * scale;
            p.v = 300 + (p.y * ct - z * st) * scale;
            p.brightness = .68 + depth / 600;
            p.front = depth > 0;
        }
        // Split the inclined orbit so the far half passes behind the graph.
        function orbit(front) {
            const phase = time * .55;
            const bank = -.5 + pan;
            for (let i = 0; i < 86; i++) {
                const t = phase - i * tau / 86;
                const z = Math.sin(t);
                if ((z >= 0) !== front) continue;
                const x = 264 * Math.cos(t);
                const y = (106 + pointerY * 90) * z;
                const scale = 1200 / (1200 - z * 240);
                ctx.globalAlpha = (.65 + z * .32) * (i < 20 ? 1 - i / 28 : .32);
                ctx.fillStyle = i === 0 ? "#fff1dc" : "#ff9157";
                ctx.beginPath();
                ctx.arc(300 + (x * Math.cos(bank) - y * Math.sin(bank)) * scale,
                    300 + (x * Math.sin(bank) + y * Math.cos(bank)) * scale,
                    (i === 0 ? 7 : i < 20 ? 3 - i / 10 : 1.3) * scale, 0, tau);
                ctx.fill();
            }
        }
        orbit(false);
        ctx.lineWidth = 1.15;
        for (const { a, b, opacity } of edges) {
            ctx.strokeStyle = a.front && b.front ? "#ff9157" : "#ded1b9";
            ctx.globalAlpha = Math.min(.94, opacity * a.brightness * b.brightness * 1.45);
            ctx.beginPath();
            ctx.moveTo(a.u, a.v);
            ctx.lineTo(b.u, b.v);
            ctx.stroke();
        }
        // Signals travel along the rotating links, behind the nodes.
        for (let i = 0; i < edges.length; i += 37) {
            const { a, b } = edges[i];
            const t = (time * .64 + i * .13) % 1;
            ctx.globalAlpha = Math.sin(Math.PI * t);
            ctx.fillStyle = "#fff1dc";
            ctx.beginPath();
            ctx.arc(a.u + (b.u - a.u) * t, a.v + (b.v - a.v) * t, 2.7, 0, tau);
            ctx.fill();
        }
        for (const p of points) {
            const r = p.size * (.52 + p.brightness * .64);
            ctx.globalAlpha = Math.min(1, p.brightness * 1.45);
            ctx.beginPath();
            ctx.arc(p.u, p.v, r, 0, tau);
            ctx.fillStyle = p.size > 5 ? "#ff8646" : "#ffefd4";
            ctx.fill();
            if (r > 6) {
                ctx.beginPath();
                ctx.arc(p.u, p.v, r + 4, 0, tau);
                ctx.strokeStyle = "#ffac75";
                ctx.stroke();
            }
        }
        orbit(true);
    }
    // Sample outlines once. The visible scene is drawn entirely on the canvas.
    const caption = document.querySelector(".signal figcaption");
    const shapes = [
        ["Vision", "M64 250 Q320 -18 576 250 Q320 518 64 250Z M414 250a94 94 0 1 1-188 0a94 94 0 1 1 188 0 M356 250a36 36 0 1 1-72 0a36 36 0 1 1 72 0"],
        ["Language", "M165 85 H475 Q555 85 555 165 V280 Q555 360 475 360 H300 L190 435 L205 360 H165 Q85 360 85 280 V165 Q85 85 165 85Z " +
            [222, 320, 418].map(x => `M${x+18} 223a18 18 0 1 1-36 0a18 18 0 1 1 36 0`).join(" ")],
        ["Trust", "M320 49 Q406 107 493 112 C493 298 448 380 320 452 C192 380 147 298 147 112 Q234 107 320 49Z M232 239 L295 302 L410 184"],
    ];
    const outlines = shapes.map(([, data]) => {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", data);
        const length = path.getTotalLength();
        return Array.from({ length: 600 }, (_, i) => path.getPointAtLength(i * length / 600));
    });
    const particles = Array.from({ length: 600 }, () => ({
        x: 58 + random() * 524, y: 54 + random() * 392,
        phase: random() * tau, speed: .3 + random() * .6,
        dx: (random() - .5) * 11, dy: (random() - .5) * 11,
        radius: 1.6 + random() * 1.6, accent: random() < .13,
    }));
    let ink, orange;
    function drawSignal(c, time) {
        const index = Math.floor(time / 7) % shapes.length;
        const label = shapes[index][0];
        if (caption.textContent !== label) caption.textContent = label;
        // One second of drift, two to gather, two to hold and two to scatter.
        const phase = time % 7;
        const t = Math.max(0, Math.min(1, (phase - 1) / 2, (7 - phase) / 2));
        const mix = t * t * (3 - 2 * t);
        const stride = c.canvas.clientWidth < 400 ? 2 : 1;
        c.clearRect(0, 0, 640, 500);
        for (let i = 0; i < particles.length; i += stride) {
            const p = particles[i], target = outlines[index][i];
            const a = p.phase + time * p.speed;
            const x = p.x + 37 * Math.sin(a);
            const y = p.y + 34 * Math.cos(a * 1.3);
            c.globalAlpha = p.accent ? 1 : .42 + .46 * mix;
            c.fillStyle = p.accent ? orange : ink;
            c.beginPath();
            c.arc(x + (target.x + p.dx - x) * mix, y + (target.y + p.dy - y) * mix,
                p.radius * (stride === 2 ? 1.4 : 1), 0, tau);
            c.fill();
        }
    }


    // A single capped frame loop services only illustrations inside the viewport.
    const toggle = document.querySelector("#motion");
    let paused = false, slow = false, frame = 0, last = 0, misses = 0;
    const scenes = new Map();
    for (const el of [canvas, document.querySelector(".signal canvas")]) {
        const context = el?.getContext("2d");
        if (!context) continue;
        el.parentElement.hidden = false;
        const scene = { el, context, visible: false, time: 0, x: 0, y: 0, tx: 0, ty: 0 };
        scenes.set(el, scene);
        if (el !== canvas) continue;
        el.addEventListener("pointermove", event => {
            if (!frame || event.pointerType !== "mouse") return;
            scene.tx = (event.offsetX / el.clientWidth - .5) * .36;
            scene.ty = (event.offsetY / el.clientHeight - .5) * .36;
        });
        el.addEventListener("pointerleave", () => { scene.tx = scene.ty = 0; });
    }

    function paint(scene) {
        const { el, context, time, x, y } = scene;
        if (el === canvas) drawHero(time, x, y);
        else drawSignal(context, time);
    }

    function animate(now) {
        const elapsed = last ? now - last : 0;
        frame = requestAnimationFrame(animate);
        if (last && elapsed < 1000 / 30 - 1) return;
        last = now;
        misses = elapsed > 75 ? misses + 1 : 0;
        if (misses >= 8) {
            slow = true;
            sync();
            return;
        }
        for (const scene of scenes.values()) {
            if (!scene.visible) continue;
            scene.time += Math.min(100, elapsed) / 1000;
            scene.x += (scene.tx - scene.x) * .065;
            scene.y += (scene.ty - scene.y) * .065;
            paint(scene);
        }
    }

    function sync() {
        cancelAnimationFrame(frame);
        last = frame = misses = 0;
        const still = motion.matches || limited || slow || !("IntersectionObserver" in window);
        toggle.hidden = still;
        const colors = getComputedStyle(document.documentElement);
        ink = colors.getPropertyValue("--ink").trim();
        orange = colors.getPropertyValue("--accent").trim();
        let visible = false;
        for (const scene of scenes.values()) {
            const { el, context } = scene;
            if (!scene.visible || document.hidden || el.hidden) continue;
            visible = true;
            const width = Math.min(el === canvas ? 1080 : Infinity, Math.round(el.clientWidth * devicePixelRatio));
            if (!width) continue;
            el.width = width;
            el.height = el === canvas ? width : Math.round(width * 500 / 640);
            const scale = width / (el === canvas ? 600 : 640);
            context.setTransform(scale, 0, 0, scale, 0, 0);
            if (still && el !== canvas) drawSignal(context, 4);
            else paint(scene);
        }
        if (visible && !paused && !still) frame = requestAnimationFrame(animate);
    }
    toggle.addEventListener("click", () => {
        paused = !paused;
        document.body.classList.toggle("motion-paused", paused);
        toggle.title = paused ? "Play animations" : "Pause animations";
        toggle.setAttribute("aria-label", toggle.title);
        toggle.querySelector("path").setAttribute("d", paused ? "M7 5l11 7-11 7Z" : "M9 6v12m6-12v12");
        sync();
    });
    document.addEventListener("visibilitychange", sync);
    new MutationObserver(sync).observe(document.documentElement, { attributeFilter: ["data-theme"] });
    window.addEventListener("resize", sync);
    motion.addEventListener?.("change", sync);
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) scenes.get(entry.target.querySelector("canvas")).visible = entry.isIntersecting;
            sync();
        });
        for (const el of scenes.keys()) observer.observe(el.parentElement);
    } else {
        for (const scene of scenes.values()) scene.visible = true;
        sync();
    }
})();
