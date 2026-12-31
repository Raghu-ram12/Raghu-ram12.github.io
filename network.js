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
    // Fit a quadratic surface to a fixed set of noisy observations. Compute
    // the training steps once, then interpolate between them for playback.
    const samples = Array.from({ length: 42 }, (_, i) => {
        const x = ((i % 7) + .1 + random() * .8) / 3.5 - 1;
        const z = (Math.floor(i / 7) + .1 + random() * .8) / 3 - 1;
        const y = x * x - .85 * z * z + .24 * x + .18 * z + (random() - .5) * .18;
        return { x, z, y };
    });
    function predict(w, x, z) {
        return w[0] + w[1] * x + w[2] * z + w[3] * x * x + w[4] * z * z;
    }
    function loss(w) {
        return samples.reduce((sum, p) => sum + (predict(w, p.x, p.z) - p.y) ** 2, 0) / samples.length;
    }
    const training = [[0, -.45, .35, 0, 0]];
    for (let step = 0; step < 48; step++) {
        const w = training[step];
        const next = w.slice();
        for (const { x, z, y } of samples) {
            const error = predict(w, x, z) - y;
            [1, x, z, x * x, z * z].forEach((feature, j) => {
                next[j] -= .32 * 2 * error * feature / samples.length;
            });
        }
        training.push(next);
    }

    function drawRegression(c, time, pan, tilt) {
        c.clearRect(0, 0, 640, 500);
        const cycle = time % 12;
        const end = training.length - 1;
        const step = Math.min(end, 2 * cycle + .38 * cycle * cycle);
        const i = Math.floor(step);
        const w = training[i].map((v, j) =>
            v + (training[Math.min(i + 1, end)][j] - v) * (step - i));
        const yaw = .56 + pan + .19 * Math.sin(time * .5);
        const pitch = .44 + tilt;
        function project(x, y, z) {
            const depth = z * Math.cos(yaw) - x * Math.sin(yaw);
            return [320 + 198 * (x * Math.cos(yaw) + z * Math.sin(yaw)),
                231 + 198 * depth * Math.sin(pitch) - 125 * y * Math.cos(pitch)];
        }
        function stroke(points, color, width) {
            c.beginPath();
            for (const point of points) c.lineTo(...point);
            c.strokeStyle = color;
            c.lineWidth = width;
            c.stroke();
        }

        // Draw the fitted surface and the vertical distance to each observation.
        const mesh = Array.from({ length: 21 }, (_, row) =>
            Array.from({ length: 21 }, (_, column) => {
                const x = column / 10 - 1, z = row / 10 - 1;
                return project(x, predict(w, x, z), z);
            }));
        c.globalAlpha = Math.min(1, (12 - cycle) * 2, cycle * 2 + .15);
        for (let j = 0; j < mesh.length; j++) {
            const edge = j === 0 || j === mesh.length - 1;
            const ink = edge ? "#ffae7c" : "#ff9157a8";
            stroke(mesh[j], ink, edge ? 2.6 : 1.5);
            stroke(mesh.map(row => row[j]), ink, edge ? 2.6 : 1.5);
        }
        for (const { x, y, z } of samples) {
            stroke([project(x, y, z), project(x, predict(w, x, z), z)], "#f1d3ae99", 1.6);
        }
        c.globalAlpha = 1;
        for (const { x, y, z } of samples) {
            c.beginPath();
            c.arc(...project(x, y, z), 5.6, 0, tau);
            c.fillStyle = "#fff1dc";
            c.fill();
            c.strokeStyle = "#241c16";
            c.lineWidth = 1.7;
            c.stroke();
        }
        c.font = c.canvas.clientWidth < 420 ? "32px Consolas, monospace" : "24px Consolas, monospace";
        c.fillStyle = "#cfc6b7";
        c.fillText("STEP " + String(i).padStart(2, "0"), 20, 472);
        c.fillStyle = "#ffac7b";
        c.fillText("MSE " + loss(w).toFixed(3), 440, 472);
        stroke([[180, 465], [416, 465]], "#584a3a", 4);
        stroke([[180, 465], [180 + 236 * step / end, 465]], "#ff9157", 4);
    }

    // A single capped frame loop services only illustrations inside the viewport.
    const toggle = document.querySelector("#motion");
    let paused = false, slow = false, frame = 0, last = 0, misses = 0;
    const scenes = new Map();
    for (const el of [canvas, document.querySelector(".regression canvas")]) {
        const context = el?.getContext("2d");
        if (!context) continue;
        el.parentElement.hidden = false;
        const scene = { el, context, visible: false, time: 0, x: 0, y: 0, tx: 0, ty: 0 };
        scenes.set(el, scene);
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
        else drawRegression(context, time, x, y);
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
        let visible = false;
        for (const scene of scenes.values()) {
            const { el, context } = scene;
            if (!scene.visible || document.hidden || el.hidden) continue;
            visible = true;
            const width = Math.min(1080, Math.round(el.clientWidth * devicePixelRatio));
            if (!width) continue;
            el.width = width;
            el.height = el === canvas ? width : Math.round(width * 500 / 640);
            const scale = width / (el === canvas ? 600 : 640);
            context.setTransform(scale, 0, 0, scale, 0, 0);
            if (still && el !== canvas) drawRegression(context, 10, 0, 0);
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
