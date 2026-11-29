window.Forest = (() => {
    const modes = {};
    const THEMES = ['beech', 'spruce', 'redwood'];
    const COLORS = [
        'page', 'bg', 'bg-secondary', 'text', 'text-secondary', 'text-tertiary',
        'accent', 'accent-secondary', 'on-accent', 'border', 'border-secondary',
        'header-bg', 'header-text', 'header-border', 'footer-bg', 'footer-text', 'footer-border',
    ];
    const STEP = 160;
    const FADE = 600;

    if (window.CSS && CSS.registerProperty) {
        COLORS.forEach(name => CSS.registerProperty({
            name: `--color-${name}`,
            syntax: '<color>',
            inherits: true,
            initialValue: '#000',
        }));
    }

    const lerp = (a, b, t) => a + (b - a) * t;

    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

    const recall = key => {
        try {
            return sessionStorage.getItem(key);
        } catch {
            return null;
        }
    };

    const remember = (key, value) => {
        try {
            sessionStorage.setItem(key, value);
        } catch { }
    };

    const parse = color => {
        if (color[0] !== '#') return color.match(/[\d.]+/g).slice(0, 3).map(Number);
        const h = color.slice(1);
        const full = h.length === 3 ? [...h].map(c => c + c).join('') : h;
        return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16));
    };

    const toHex = rgb => '#' + rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');

    const mix = (a, b, t) => {
        const [ca, cb] = [parse(a), parse(b)];
        return toHex(ca.map((v, i) => lerp(v, cb[i], t)));
    };

    const rgba = (hex, a) => `rgba(${parse(hex).join(',')},${a})`;

    const rng = seed => () => {
        seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const tokens = theme => {
        const probe = document.createElement('div');
        probe.dataset.theme = theme;
        document.body.append(probe);
        const css = getComputedStyle(probe);
        const get = name => toHex(parse(css.getPropertyValue(name).trim()));
        const page = get('--color-page');
        const accent = get('--color-accent');
        const accent2 = get('--color-accent-secondary');
        const trunk = get('--color-border-secondary');
        probe.remove();

        const [r, g, b] = parse(page);
        const dark = (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5;

        return {
            dark,
            page,
            accent,
            accent2,
            near: mix(trunk, '#000000', 0.45),
            far: dark ? mix(page, accent, 0.28) : mix(page, trunk, 0.25),
            mist: dark ? mix(page, accent, 0.18) : mix(page, '#ffffff', 0.6),
            light: dark ? mix(accent, '#ffffff', 0.45) : accent2,
        };
    };

    const start = () => {
        const root = document.querySelector('.forest');
        const query = new URLSearchParams(location.search).get('forest');
        const name = [query, recall('forest'), 'trees'].find(n => modes[n]);
        if (!root || !name) return;

        const html = document.documentElement;
        const button = root.querySelector('.leaf-regrow');
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const coarse = matchMedia('(pointer: coarse)').matches;
        const target = { x: 0, y: 0, on: 0 };
        const pointer = { x: 0, y: 0, on: 0 };
        let scene;
        let size = '';
        let last = 0;
        let raf = 0;
        let timer = 0;
        let busy = false;

        const resize = () => {
            const { width, height } = root.getBoundingClientRect();
            const next = `${Math.round(width)}x${Math.round(height)}`;
            if (next === size) return;
            size = next;
            scene.resize(Math.round(width), Math.round(height));
            if (still) scene.frame(0, 0, pointer);
        };

        const build = (mode, theme) => {
            root.dataset.forest = mode;
            scene = modes[mode](root, tokens(theme));
            size = '';
            resize();
        };

        const pick = () => {
            const theme = html.dataset.theme;
            const options = THEMES
                .flatMap(t => Object.keys(modes).map(m => [t, m]))
                .filter(([t, m]) => t !== theme || m !== root.dataset.forest);
            return options[Math.floor(Math.random() * options.length)];
        };

        const stagger = (parts, apply) => {
            parts.forEach((el, i) => setTimeout(() => apply(el), i * STEP));
            return wait(parts.length * STEP + FADE);
        };

        const regrow = async () => {
            if (busy) return;
            busy = true;
            button.classList.add('is-growing');

            const [theme, mode] = pick();
            const [theme, mode] = pick();
            remember('theme', theme);
            remember('forest', mode);
            const old = root.querySelector('.forest-stage');
            html.dataset.theme = theme;

            if (!still) await stagger([...old.children].reverse(), el => { el.style.opacity = 0; });
            old.remove();
            build(mode, theme);

            if (!still) {
                const parts = [...root.querySelector('.forest-stage').children];
                parts.forEach(el => { el.style.opacity = 0; });
                void root.offsetWidth;
                await stagger(parts, el => { el.style.opacity = ''; });
            }

            button.classList.remove('is-growing');
            busy = false;
        };

        const tick = now => {
            const dt = Math.min(now - last, 64);
            last = now;
            if (coarse) {
                target.x = Math.sin(now / 5000);
                target.y = Math.cos(now / 7000) * 0.5;
            }
            const k = 1 - Math.exp(-dt / 180);
            for (const key of ['x', 'y', 'on']) pointer[key] += (target[key] - pointer[key]) * k;
            scene.frame(now, dt, pointer);
            raf = requestAnimationFrame(tick);
        };

        const play = () => {
            last = performance.now();
            raf = requestAnimationFrame(tick);
        };

        root.addEventListener('pointermove', e => {
            if (e.pointerType !== 'mouse') return;
            const r = root.getBoundingClientRect();
            target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
            target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
            target.on = 1;
        });

        root.addEventListener('pointerleave', () => {
            target.x = 0;
            target.y = 0;
            target.on = 0;
        });

        document.addEventListener('visibilitychange', () => {
            if (still) return;
            if (document.hidden) cancelAnimationFrame(raf);
            else play();
        });

        new ResizeObserver(() => {
            clearTimeout(timer);
            timer = setTimeout(resize, 150);
        }).observe(root);

        if (button) button.addEventListener('click', regrow);

        build(name, html.dataset.theme);
        if (!still) play();
    };

    document.addEventListener('DOMContentLoaded', start);

    return { modes, lerp, mix, rgba, rng };
})();