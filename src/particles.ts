const canvas = document.querySelector<HTMLCanvasElement>("#particles")!;
const hero = canvas.parentElement!;
const ctx = canvas.getContext("2d")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const random = Math.random;
let width = 0,
  height = 0,
  mobile = false;
let pointer: { x: number; y: number } | undefined;
const words = ["xd", "jamon", "wach0s", "abc", "max", "zzz"];
const glyph = () => random().toString(36).slice(2, 3);
function dot(x = random() * width, y = random() * height) {
  const angle = random() * Math.PI * 2;
  const speed = (mobile ? 25 : 48) * (0.5 + random());
  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r: 2 + random(),
  };
}
function letter() {
  return {
    x: random() * width,
    y: random() * height,
    text: glyph(),
    size: mobile ? 12 + random() * 8 : 14 + random() * 20,
    speed: (height + 50) / ((mobile ? 9 : 7) + random() * 4),
  };
}
let dots: ReturnType<typeof dot>[] = [];
let letters: ReturnType<typeof letter>[] = [];
function resize() {
  width = hero.clientWidth;
  height = hero.clientHeight;
  mobile = width < 768;
  const scale = mobile ? 1 : Math.min(devicePixelRatio, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  dots = Array.from({ length: mobile ? 25 : 80 }, () => dot());
  letters = Array.from({ length: mobile ? 10 : 40 }, letter);
  draw(0);
}
function draw(dt: number) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = ctx.strokeStyle = getComputedStyle(canvas).color;
  for (const p of dots) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (pointer && !mobile) {
      const dx = p.x - pointer.x,
        dy = p.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 100) {
        const push = ((100 - distance) * dt * 5) / Math.max(distance, 1);
        p.x += dx * push;
        p.y += dy * push;
      }
    }
    p.x = (p.x + width) % width;
    p.y = (p.y + height) % height;
    ctx.globalAlpha = 0.4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
    ctx.fill();
  }
  if (!mobile)
    dots.forEach((p, i) => {
      for (let j = 0; j < i; j++) {
        const q = dots[j];
        const squared = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
        if (squared >= 120 ** 2) continue;
        ctx.globalAlpha = 0.2 * (1 - Math.sqrt(squared) / 120);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    });
  ctx.globalAlpha = 0.65;
  for (const l of letters) {
    l.y += l.speed * dt;
    if (l.y > height + l.size) {
      l.y = 0;
      l.x = random() * width;
      l.text =
        random() < 0.1 ? words[Math.floor(random() * words.length)] : glyph();
    }
    ctx.font = l.size + "px monospace";
    ctx.fillText(l.text, l.x, l.y);
  }
}
hero.addEventListener("pointermove", (e) => {
  const box = hero.getBoundingClientRect();
  pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
});
hero.addEventListener("pointerleave", () => (pointer = undefined));
hero.addEventListener("click", (e) => {
  if (mobile || reduced.matches || (e.target as Element).closest("a,button"))
    return;
  const box = hero.getBoundingClientRect();
  dots.splice(0, 4);
  for (let i = 0; i < 4; i++)
    dots.push(dot(e.clientX - box.left, e.clientY - box.top));
});
let frame = 0,
  last = 0,
  visible = false;
function animate(now: number) {
  draw(Math.min((now - last) / 1000, 0.05));
  last = now;
  frame = requestAnimationFrame(animate);
}
function sync() {
  cancelAnimationFrame(frame);
  if (visible && !reduced.matches && !document.hidden) {
    last = performance.now();
    frame = requestAnimationFrame(animate);
  }
}
new ResizeObserver(resize).observe(hero);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe(hero);
reduced.addEventListener("change", sync);
document.addEventListener("visibilitychange", sync);
new MutationObserver(() => draw(0)).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["class"],
});
