// Prism WebGL Background Animation (Vanilla JS version)
// Simplified version for HTML/CSS/JS implementation

class PrismBackground {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.options = {
            height: options.height || 3.5,
            baseWidth: options.baseWidth || 5.5,
            glow: options.glow || 1,
            scale: options.scale || 3.6,
            hueShift: options.hueShift || 0,
            timeScale: options.timeScale || 0.5,
            ...options
        };

        this.init();
    }

    init() {
        // Create canvas
        this.canvas = document.createElement('canvas');
        this.canvas.style.cssText = `
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: block;
        `;
        this.container.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');

        // Setup resize observer
        this.resizeObserver = new ResizeObserver(() => this.resize());
        this.resizeObserver.observe(this.container);

        this.resize();
        this.animate();
    }

    resize() {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.canvas.width = width * dpr;
        this.canvas.height = height * dpr;
        this.canvas.style.width = width + 'px';
        this.canvas.style.height = height + 'px';

        this.ctx.scale(dpr, dpr);
        this.width = width;
        this.height = height;
    }

    animate() {
        const draw = (timestamp) => {
            this.time = timestamp * 0.001 * this.options.timeScale;
            this.render();
            this.rafId = requestAnimationFrame(draw);
        };
        this.rafId = requestAnimationFrame(draw);
    }

    render() {
        const { ctx, width, height, time } = this;
        
        // Clear canvas with dark background
        ctx.fillStyle = 'rgba(6, 0, 16, 0.1)';
        ctx.fillRect(0, 0, width, height);

        // Create gradient effect
        const gradient = ctx.createRadialGradient(
            width / 2, height / 2, 0,
            width / 2, height / 2, Math.max(width, height) / 2
        );
        
        const hue = (time * 10 + this.options.hueShift) % 360;
        gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, 0.1)`);
        gradient.addColorStop(0.5, `hsla(${hue + 30}, 100%, 40%, 0.05)`);
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Draw animated shapes
        const numShapes = 5;
        for (let i = 0; i < numShapes; i++) {
            const angle = (time + i * Math.PI * 2 / numShapes) * 0.5;
            const x = width / 2 + Math.cos(angle) * width * 0.3;
            const y = height / 2 + Math.sin(angle) * height * 0.3;
            const size = 50 + Math.sin(time + i) * 20;

            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${hue + i * 20}, 100%, 50%, 0.05)`;
            ctx.fill();
        }
    }

    destroy() {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
        }
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
}

// Initialize Prism background on hero section
document.addEventListener('DOMContentLoaded', () => {
    const heroPrism = document.getElementById('hero-prism');
    if (heroPrism) {
        new PrismBackground('hero-prism', {
            height: 3.5,
            baseWidth: 5.5,
            glow: 1.5,
            scale: 3.6,
            hueShift: 280,
            timeScale: 0.3
        });
    }
});