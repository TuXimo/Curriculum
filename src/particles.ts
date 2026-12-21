const canvas = document.querySelector<HTMLCanvasElement>("#particles")!;
const hero = canvas.parentElement!;
const ctx = canvas.getContext("2d")!;
const portrait = document.getElementById("portrait")!;
const portraitTrigger =
  document.querySelector<HTMLButtonElement>("#portrait-trigger")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const desktop = matchMedia(
  "(min-width: 768px) and (not (pointer: coarse))",
);
const random = Math.random;
let width = 0,
  height = 0,
  mobile = false;
let pointer: { x: number; y: number } | undefined;
const words = ["xd", "jamon", "wach0s", "abc", "max", "zzz"];
const glyph = () => random().toString(36).slice(2, 3);
function dot(
  x = random() * width,
  y = random() * height,
  angle = random() * Math.PI * 2,
) {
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
type Spark = {
  angle: number;
  distance: number;
  size: number;
  lifetime: number;
};
type Burst = {
  x: number;
  y: number;
  radius: number;
  strength: number;
  age: number;
  sparks: Spark[];
};
let bursts: Burst[] = [];
let portraitPulse: Animation | undefined;
const minPortraitScale = 0.005;
const portraitScaleKey = "portrait-scale";
const navigation = performance.getEntriesByType("navigation")[0] as
  | PerformanceNavigationTiming
  | undefined;
let portraitScale = readPortraitScale(navigation?.type === "reload");
let portraitConverted = false;
const maxChargeMs = 1800;
let portraitHoldStartedAt: number | undefined;

function readPortraitScale(reload = false) {
  try {
    if (reload) sessionStorage.removeItem(portraitScaleKey);
    const scale = Number(sessionStorage.getItem(portraitScaleKey) ?? 1);
    if (scale >= minPortraitScale && scale <= 1) return scale;
  } catch {}
  return 1;
}

function convertPortrait() {
  if (portraitConverted) return;
  if (width && height) {
    const heroBox = hero.getBoundingClientRect();
    const photoBox = portraitTrigger.getBoundingClientRect();
    dots.push(
      dot(
        photoBox.left + photoBox.width / 2 - heroBox.left,
        photoBox.top + photoBox.height / 2 - heroBox.top,
      ),
    );
  }
  portraitConverted = true;
  portraitTrigger.style.visibility = "hidden";
}

function syncPortrait() {
  portraitPulse?.cancel();
  portraitHoldStartedAt = undefined;
  bursts = [];
  const converted = portraitScale === minPortraitScale;
  if (portraitScale !== 1) {
    portraitTrigger.style.transform = `scale(${portraitScale})`;
  } else {
    portraitTrigger.style.removeProperty("transform");
  }
  if (converted) {
    convertPortrait();
  } else {
    if (portraitConverted && dots.length > (mobile ? 25 : 80)) dots.pop();
    portraitConverted = false;
    portraitTrigger.style.removeProperty("visibility");
  }
  portraitTrigger.disabled = reduced.matches || converted;
}

function currentPortraitScale() {
  return (
    portraitTrigger.getBoundingClientRect().width / portraitTrigger.offsetWidth
  );
}

function holdPortrait(event: PointerEvent) {
  if (
    !desktop.matches ||
    portraitTrigger.disabled ||
    event.pointerType !== "mouse" ||
    event.button !== 0
  )
    return;

  const currentScale = currentPortraitScale();
  portraitPulse?.cancel();
  portraitHoldStartedAt = performance.now();
  portraitPulse = portraitTrigger.animate(
    [
      { transform: `scale(${currentScale})`, offset: 0, easing: "ease-out" },
      {
        transform: `scale(${Math.max(currentScale, portraitScale * 1.06)})`,
        offset: 0.17,
        easing: "ease-out",
      },
      {
        transform: `scale(${Math.max(currentScale, portraitScale * 1.12)})`,
        offset: 1,
      },
    ],
    { duration: maxChargeMs, fill: "forwards" },
  );
}

function releasePortraitHold() {
  if (portraitHoldStartedAt === undefined) return;
  const currentScale = currentPortraitScale();
  portraitHoldStartedAt = undefined;
  portraitPulse?.cancel();
  portraitPulse = portraitTrigger.animate(
    [
      { transform: `scale(${currentScale})` },
      { transform: `scale(${portraitScale})` },
    ],
    { duration: 180, easing: "ease-out" },
  );
}

function shockwaveRadius(burst: Burst, progress: number) {
  return burst.radius + 4 + 96 * burst.strength * (1 - (1 - progress) ** 2);
}

function pushByShockwaves(
  point: { x: number; y: number },
  dt: number,
  force: number,
) {
  for (const burst of bursts) {
    const progress = burst.age / 0.55;
    if (progress >= 1) continue;
    const dx = point.x - burst.x;
    const dy = point.y - burst.y;
    const distance = Math.hypot(dx, dy);
    const gap = Math.abs(distance - shockwaveRadius(burst, progress));
    const waveWidth = 40 + 15 * (burst.strength - 1);
    if (gap < waveWidth) {
      const push =
        (1 - gap / waveWidth) * (1 - progress) * dt * force * burst.strength;
      point.x += (dx / Math.max(distance, 1)) * push;
      point.y += (dy / Math.max(distance, 1)) * push;
    }
  }
}

function emitPortraitBurst(strength: number) {
  const box = hero.getBoundingClientRect();
  const photo = portrait.getBoundingClientRect();
  const x = photo.left + photo.width / 2 - box.left;
  const y = photo.top + photo.height / 2 - box.top;
  const radius = Math.max(photo.width, photo.height) / 2;
  const count = 48;
  const distance = 210 * (1 + 0.45 * (strength - 1));
  const sparks = Array.from({ length: count }, (_, i) => ({
    angle: ((i + random()) / count) * 2 * Math.PI,
    distance: distance * (0.35 + random() * 0.65),
    lifetime: 0.55 + random() * 0.6,
    size: 1.2 + random() * 2.2,
  }));

  // Keep rapid clicks bounded while allowing several bursts to overlap.
  if (bursts.length >= 3) bursts.shift();
  bursts.push({
    x,
    y,
    radius,
    strength,
    age: 0,
    sparks,
  });

  // Send some normal background dots outward from around the portrait.
  const backgroundCount = 8;
  const origin = radius + 12;
  dots.splice(0, backgroundCount);
  for (let i = 0; i < backgroundCount; i++) {
    const angle = ((i + random()) / backgroundCount) * 2 * Math.PI;
    dots.push(
      dot(x + Math.cos(angle) * origin, y + Math.sin(angle) * origin, angle),
    );
  }
}

function activatePortrait() {
  if (reduced.matches || portraitScale === minPortraitScale) return;

  const currentScale = currentPortraitScale();
  if (desktop.matches) {
    const charge =
      portraitHoldStartedAt === undefined
        ? 0
        : Math.min(1, (performance.now() - portraitHoldStartedAt) / maxChargeMs);
    emitPortraitBurst(1 + 1.5 * charge);
  }
  portraitHoldStartedAt = undefined;
  portraitPulse?.cancel();

  // Keep reducing by a tenth of the original size until only a dot remains.
  portraitScale = Math.max(minPortraitScale, portraitScale - 0.1);
  try {
    sessionStorage.setItem(portraitScaleKey, String(portraitScale));
  } catch {}
  portraitTrigger.style.transform = `scale(${portraitScale})`;
  portraitPulse = portraitTrigger.animate(
    [
      { transform: `scale(${currentScale})`, offset: 0, easing: "ease-out" },
      {
        transform: `scale(${portraitScale * 0.93})`,
        offset: 0.42,
        easing: "ease-out",
      },
      {
        transform: `scale(${portraitScale * 1.055})`,
        offset: 0.7,
        easing: "ease-in-out",
      },
      { transform: `scale(${portraitScale})`, offset: 1 },
    ],
    { duration: 520 },
  );

  if (portraitScale === minPortraitScale) {
    portraitTrigger.disabled = true;
    portraitPulse.onfinish = () => {
      if (portraitScale === minPortraitScale) {
        convertPortrait();
      }
    };
  }
}

function drawBursts(dt: number) {
  if (!bursts.length) return;

  ctx.save();
  ctx.lineCap = "round";
  for (const burst of bursts) {
    burst.age += dt;

    // Two widening shockwaves outline the portrait before fading.
    for (const delay of [0, 0.12]) {
      const progress = (burst.age - delay) / 0.55;
      if (progress < 0 || progress >= 1) continue;
      const fade = 1 - progress;
      ctx.globalAlpha = Math.min(0.9, (0.5 + 0.15 * burst.strength) * fade ** 2);
      ctx.lineWidth = (0.5 + 2.5 * fade) * (1 + 0.45 * (burst.strength - 1));
      ctx.beginPath();
      ctx.arc(
        burst.x,
        burst.y,
        shockwaveRadius(burst, progress),
        0,
        2 * Math.PI,
      );
      ctx.stroke();
    }

    for (const spark of burst.sparks) {
      const progress = burst.age / spark.lifetime;
      if (progress >= 1) continue;
      const fade = 1 - progress;
      const dx = Math.cos(spark.angle);
      const dy = Math.sin(spark.angle);
      const radius = burst.radius + 5 + spark.distance * (1 - fade ** 2);
      const x = burst.x + dx * radius;
      const y = burst.y + dy * radius + progress ** 2 * 48;
      const trail = spark.size * 5 * fade * (1 + 0.25 * (burst.strength - 1));

      ctx.globalAlpha = fade * 0.65;
      ctx.lineWidth = spark.size * fade;
      ctx.beginPath();
      ctx.moveTo(x - dx * trail, y - dy * trail);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.globalAlpha = fade;
      ctx.beginPath();
      ctx.arc(x, y, spark.size * (0.4 + 0.6 * fade), 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  ctx.restore();
  bursts = bursts.filter((burst) => burst.age < 1.15);
}

function resize() {
  width = hero.clientWidth;
  height = hero.clientHeight;
  mobile = width < 768;
  const scale = mobile ? 1 : Math.min(devicePixelRatio, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const dotCount = (mobile ? 25 : 80) + Number(portraitConverted);
  dots = Array.from({ length: dotCount }, () => dot());
  letters = Array.from({ length: mobile ? 10 : 40 }, letter);
  bursts = [];
  draw(0);
}
function draw(dt: number) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = ctx.strokeStyle = getComputedStyle(canvas).color;
  for (const p of dots) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (pointer && desktop.matches) {
      const dx = p.x - pointer.x,
        dy = p.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 100) {
        const push = ((100 - distance) * dt * 5) / Math.max(distance, 1);
        p.x += dx * push;
        p.y += dy * push;
      }
    }
    pushByShockwaves(p, dt, 180);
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
    pushByShockwaves(l, dt, 360);
    if (l.y > height + l.size) {
      l.y = 0;
      l.x = random() * width;
      l.text =
        random() < 0.1 ? words[Math.floor(random() * words.length)] : glyph();
    }
    ctx.font = l.size + "px monospace";
    ctx.fillText(l.text, l.x, l.y);
  }
  drawBursts(dt);
}
syncPortrait();
desktop.addEventListener("change", () => {
  syncPortrait();
  draw(0);
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    portraitScale = readPortraitScale();
    syncPortrait();
    draw(0);
  }
});
portraitTrigger.addEventListener("pointerdown", holdPortrait);
portraitTrigger.addEventListener("pointerleave", releasePortraitHold);
portraitTrigger.addEventListener("pointercancel", releasePortraitHold);
window.addEventListener("pointerup", () => {
  if (portraitHoldStartedAt !== undefined) setTimeout(releasePortraitHold, 0);
});
window.addEventListener("blur", releasePortraitHold);
portraitTrigger.addEventListener("click", activatePortrait);
hero.addEventListener("pointermove", (e) => {
  const box = hero.getBoundingClientRect();
  pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
});
hero.addEventListener("pointerleave", () => (pointer = undefined));
hero.addEventListener("click", (e) => {
  if (
    !desktop.matches ||
    reduced.matches ||
    (e.target as Element).closest("a,button")
  )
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
reduced.addEventListener("change", () => {
  syncPortrait();
  draw(0);
  sync();
});
document.addEventListener("visibilitychange", sync);
new MutationObserver(() => draw(0)).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["class"],
});
