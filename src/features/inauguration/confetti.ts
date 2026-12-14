type Shape = "dot" | "strip" | "square";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shape: Shape;
  rot: number;
  spin: number;
  tilt: number;
  tiltSpeed: number;
  sway: number;
  drag: number;
  gravity: number;
  age: number;
  life: number;
}

const COLORS = ["#34D399", "#059669", "#A7F3D0", "#FFFFFF", "#CBD5E1", "#6EE7B7"];

const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];
const between = (min: number, max: number) => min + Math.random() * (max - min);

export function createConfetti(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const particles: Particle[] = [];
  let frame = 0;
  let last = 0;
  let width = 0;
  let height = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const add = (p: Omit<Particle, "age" | "rot" | "spin" | "tilt" | "tiltSpeed" | "sway">) => {
    particles.push({
      ...p,
      age: 0,
      rot: between(0, Math.PI * 2),
      spin: between(-9, 9),
      tilt: between(0, Math.PI * 2),
      tiltSpeed: between(4, 11),
      sway: between(0, Math.PI * 2),
    });
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const draw = (p: Particle) => {
    if (!ctx) return;
    const fade = Math.min(1, (p.life - p.age) / 0.6);
    ctx.globalAlpha = Math.max(0, fade);
    ctx.fillStyle = p.color;
    if (p.shape === "dot") {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, Math.cos(p.tilt));
    const w = p.shape === "strip" ? p.size * 0.45 : p.size;
    ctx.fillRect(-w / 2, -p.size / 2, w, p.size);
    ctx.restore();
  };

  function tick(now: number) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    ctx?.clearRect(0, 0, width, height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      const damp = Math.pow(p.drag, dt * 60);
      p.vx *= damp;
      p.vy = p.vy * damp + p.gravity * dt;
      p.sway += dt * 3;
      p.x += (p.vx + (p.shape === "dot" ? 0 : Math.sin(p.sway) * 40)) * dt;
      p.y += p.vy * dt;
      p.rot += p.spin * dt;
      p.tilt += p.tiltSpeed * dt;
      if (p.age >= p.life || p.y > height + 40) particles.splice(i, 1);
      else draw(p);
    }
    if (ctx) ctx.globalAlpha = 1;
    frame = particles.length ? requestAnimationFrame(tick) : 0;
  }

  return {
    burst(x: number, y: number, count: number) {
      for (let i = 0; i < count; i++) {
        const angle = between(0, Math.PI * 2);
        const speed = between(260, 980);
        add({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 120,
          size: between(2, 6),
          color: pick(COLORS),
          shape: Math.random() < 0.7 ? "dot" : "square",
          drag: 0.955,
          gravity: 520,
          life: between(1.6, 2.8),
        });
      }
    },
    cannon(x: number, y: number, angle: number, count: number) {
      for (let i = 0; i < count; i++) {
        const a = angle + between(-0.32, 0.32);
        const speed = between(900, 1650);
        add({
          x,
          y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          size: between(8, 15),
          color: pick(COLORS),
          shape: Math.random() < 0.6 ? "strip" : "square",
          drag: 0.972,
          gravity: 760,
          life: between(3.4, 5),
        });
      }
    },
    rain(count: number) {
      for (let i = 0; i < count; i++) {
        add({
          x: between(0, width),
          y: between(-height * 0.6, -20),
          vx: between(-40, 40),
          vy: between(60, 200),
          size: between(7, 13),
          color: pick(COLORS),
          shape: Math.random() < 0.55 ? "strip" : "square",
          drag: 0.985,
          gravity: 160,
          life: between(4, 6),
        });
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
      frame = 0;
      particles.length = 0;
      window.removeEventListener("resize", resize);
    },
  };
}
