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
    // Illustrate the terminal simulator on a perspective grid. Each launch
    // has constant horizontal velocity and constant downward acceleration.
    function drawTrajectory(c, time, pan, tilt) {
        c.clearRect(0, 0, 640, 500);
        const yaw = .35 + pan + .17 * Math.sin(time * .4);
        const pitch = .42 + tilt;
        function project(x, height, z) {
            const depth = z * Math.cos(yaw) - x * Math.sin(yaw);
            const scale = 1100 / (1100 - depth * Math.cos(pitch) - height * Math.sin(pitch));
            return [320 + scale * (x * Math.cos(yaw) + z * Math.sin(yaw)),
                340 - scale * (height * Math.cos(pitch) - depth * Math.sin(pitch))];
        }
        function line(a, b, ink, width = 1.5) {
            c.strokeStyle = ink;
            c.lineWidth = width;
            c.beginPath();
            c.moveTo(...a);
            c.lineTo(...b);
            c.stroke();
        }
        function dot(point, radius, ink) {
            c.fillStyle = ink;
            c.beginPath();
            c.arc(...point, radius, 0, tau);
            c.fill();
        }
        for (let x = -240; x <= 240; x += 40) {
            line(project(x, 0, -120), project(x, 0, 120), "#51483c");
        }
        for (let z = -120; z <= 120; z += 40) {
            line(project(-240, 0, z), project(240, 0, z), z ? "#51483c" : "#bda588");
        }
        const phase = time / 4.5 + .38;
        const progress = Math.min(1, (phase % 1) * 1.12);
        [140, 240, 195].forEach((peak, i) => {
            const active = Math.floor(phase) % 3 === i;
            const z = (i - 1) * 80;
            const arc = t => project(440 * t - 220, 4 * peak * t * (1 - t), z);
            for (let step = 0; step <= 64; step++) {
                const t = step / 64;
                if (active && t < progress) {
                    line(arc(t), arc(Math.min(progress, t + 1 / 64)), "#ff9157", 4);
                } else if (step % 2 === 0) {
                    dot(arc(t), 2, active ? "#ffbf96" : "#9c8e78");
                }
            }
            dot(arc(0), 6, "#fff1dc");
            dot(arc(1), 6, "#fff1dc");
            if (!active) return;
            const ball = arc(progress);
            const shadow = project(440 * progress - 220, 0, z);
            c.setLineDash([5, 7]);
            line(ball, shadow, "#d7b48d");
            c.setLineDash([]);
            dot(shadow, 6, "#ff9157");
            dot(ball, 13, "#ff9157");
            dot([ball[0] - 4, ball[1] - 4], 5, "#fff1dc");
        });
    }

    // A single capped frame loop services only illustrations inside the viewport.
    const toggle = document.querySelector("#motion");
    let paused = false, slow = false, frame = 0, last = 0, misses = 0;
    const scenes = new Map();
    for (const el of [canvas, document.querySelector(".trajectory canvas")]) {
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
        else drawTrajectory(context, time, x, y);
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
            paint(scene);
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
