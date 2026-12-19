interface Body {
  element: HTMLAnchorElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
}

export function setupSkillMotion(
  field: HTMLElement,
  button: HTMLButtonElement,
) {
  const links = [...field.querySelectorAll<HTMLAnchorElement>(".skill")];
  if (!links.length) return;
  const desktop = matchMedia(
    "(min-width: 48rem) and (not (pointer: coarse)) and (prefers-reduced-motion: no-preference)",
  );
  const gap = 6;
  const margin = 4;
  let bodies: Body[] = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let visible = false;
  let paused = false;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function draw() {
    for (const body of bodies) {
      body.element.style.transform = `translate3d(${body.x}px, ${body.y}px, 0)`;
    }
  }

  function collides(body: Body, x: number, y: number) {
    return bodies.some(
      (other) =>
        other !== body &&
        x < other.x + other.width + gap &&
        x + body.width + gap > other.x &&
        y < other.y + other.height + gap &&
        y + body.height + gap > other.y,
    );
  }

  // Each axis is tested against the other icons before the new position is accepted.
  // Starting with separated positions means the icons can bounce without overlapping.
  function move(body: Body, axis: "x" | "y", dt: number) {
    const horizontal = axis === "x";
    const velocity = horizontal ? "vx" : "vy";
    const min = margin;
    const max = horizontal
      ? width - margin - body.width
      : height - margin - body.height;
    let next = body[axis] + body[velocity] * dt;
    let hitWall = false;
    if (next < min || next > max) {
      next = next < min ? min + (min - next) : max - (next - max);
      body[velocity] *= -1;
      hitWall = true;
    }
    if (
      collides(body, horizontal ? next : body.x, horizontal ? body.y : next)
    ) {
      if (!hitWall) body[velocity] *= -1;
      return;
    }
    body[axis] = next;
  }

  function animate(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    for (const body of bodies) {
      if (body.element.matches(":hover, :focus-visible")) continue;
      move(body, "x", dt);
      move(body, "y", dt);
    }
    draw();
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    if (!bodies.length || !visible || document.hidden || paused) {
      stop();
    } else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  function staticLayout() {
    stop();
    bodies = [];
    field.classList.remove("is-floating");
    for (const link of links) link.style.removeProperty("transform");
    width = field.clientWidth;
    height = field.clientHeight;
  }

  function layout() {
    if (!desktop.matches) {
      staticLayout();
      return;
    }
    if (field.clientWidth === width && field.clientHeight === height) return;

    stop();
    field.classList.add("is-floating");
    width = field.clientWidth;
    height = field.clientHeight;
    const availableWidth = width - 2 * margin;
    const availableHeight = height - 2 * margin;
    const itemWidth = Math.max(...links.map((link) => link.offsetWidth));
    const itemHeight = Math.max(...links.map((link) => link.offsetHeight));
    const maxColumns = Math.floor(availableWidth / (itemWidth + gap));
    const maxRows = Math.floor(availableHeight / (itemHeight + gap));

    if (maxColumns * maxRows < links.length) {
      staticLayout();
      return;
    }

    const columns = Math.min(
      maxColumns,
      Math.max(
        Math.ceil(links.length / maxRows),
        Math.ceil(Math.sqrt((links.length * availableWidth) / availableHeight)),
      ),
    );
    const rows = Math.ceil(links.length / columns);
    const rowHeight = availableHeight / rows;
    bodies = links.map((element, i) => {
      const row = Math.floor(i / columns);
      const itemsInRow = Math.min(columns, links.length - row * columns);
      const columnWidth = availableWidth / itemsInRow;
      const angle = ((35 + ((i * 7) % 21)) * Math.PI) / 180;
      const speed = 112 + (i % 3) * 14;
      const offsetX =
        Math.sin(i * 2.4 + 0.8) * (columnWidth - itemWidth - gap) * 0.35;
      const offsetY = Math.cos(i * 1.9) * (rowHeight - itemHeight - gap) * 0.35;
      return {
        element,
        x:
          margin +
          ((i % columns) + 0.5) * columnWidth -
          element.offsetWidth / 2 +
          offsetX,
        y:
          margin + (row + 0.5) * rowHeight - element.offsetHeight / 2 + offsetY,
        vx: (i % 2 === 0 ? 1 : -1) * Math.cos(angle) * speed,
        vy: (i % 4 < 2 ? 1 : -1) * Math.sin(angle) * speed,
        width: element.offsetWidth,
        height: element.offsetHeight,
      };
    });
    draw();
    sync();
  }

  button.addEventListener("click", () => {
    paused = !paused;
    const label = paused
      ? button.dataset.resumeLabel!
      : button.dataset.pauseLabel!;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.toggleAttribute("data-paused", paused);
    sync();
  });
  new ResizeObserver(layout).observe(field);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(field);
  desktop.addEventListener("change", () => {
    width = 0;
    layout();
  });
  document.addEventListener("visibilitychange", sync);
  layout();
}
