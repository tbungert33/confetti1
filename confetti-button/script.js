(function () {
  const svgNamespace = "http://www.w3.org/2000/svg";

  /** @type {SVGSVGElement | null} */
  const confettiSvg = document.getElementById("confetti");
  /** @type {HTMLButtonElement | null} */
  const button = document.getElementById("confettiButton");

  if (!confettiSvg || !button) return;

  const colors = [
    "#ef4444",
    "#f59e0b",
    "#22c55e",
    "#3b82f6",
    "#a855f7",
    "#ec4899",
    "#10b981",
    "#eab308"
  ];

  button.addEventListener("click", (event) => {
    const buttonRect = button.getBoundingClientRect();
    const originX = buttonRect.left + buttonRect.width / 2;
    const originY = buttonRect.top + buttonRect.height / 2;
    throwConfetti({ x: originX, y: originY, count: 120 });
  });

  /**
   * @param {{ x: number; y: number; count?: number }} options
   */
  function throwConfetti(options) {
    const count = Math.max(10, Math.min(options.count || 80, 400));
    const viewportHeight = window.innerHeight;

    for (let i = 0; i < count; i++) {
      const shape = createRandomShape();
      const size = randomInRange(6, 14);

      // Randomly use rect/triangle/circle with varied sizes
      if (shape.tagName === "rect") {
        shape.setAttribute("width", String(size));
        shape.setAttribute("height", String(size * randomInRange(0.8, 1.6)));
        shape.setAttribute("rx", "1.5");
        shape.setAttribute("ry", "1.5");
      } else if (shape.tagName === "circle") {
        shape.setAttribute("r", String(size * 0.6));
        shape.setAttribute("cx", "0");
        shape.setAttribute("cy", "0");
      } else if (shape.tagName === "polygon") {
        const w = size * randomInRange(0.9, 1.6);
        const h = size * randomInRange(0.9, 1.4);
        // An isosceles triangle centered at (0,0)
        const points = [
          [0, -h / 2],
          [-w / 2, h / 2],
          [w / 2, h / 2]
        ]
          .map((p) => p.join(","))
          .join(" ");
        shape.setAttribute("points", points);
      }

      shape.setAttribute("class", "piece");
      shape.setAttribute("fill", colors[(Math.random() * colors.length) | 0]);

      const initialRotation = randomInRange(-180, 180);
      const finalRotation = initialRotation + randomSigned(randomInRange(360, 1440));
      const horizontalDrift = randomSigned(randomInRange(80, 260));
      const verticalFall = randomInRange(window.innerHeight * 0.6, window.innerHeight * 1.1);
      const duration = randomInRange(0.9, 1.8);
      const delay = randomInRange(0, 0.18);

      shape.style.setProperty("--x", `${options.x}px`);
      shape.style.setProperty("--y", `${options.y}px`);
      shape.style.setProperty("--dx", `${horizontalDrift}px`);
      shape.style.setProperty("--dy", `${verticalFall}px`);
      shape.style.setProperty("--r0", `${initialRotation}deg`);
      shape.style.setProperty("--r1", `${finalRotation}deg`);
      shape.style.animation = `confetti-fall ${duration}s cubic-bezier(0.12, 0.6, 0.2, 1) ${delay}s forwards`;

      confettiSvg.appendChild(shape);

      // Clean up after the animation completes
      const ttl = (duration + delay) * 1000 + 40;
      window.setTimeout(() => {
        if (shape.parentNode === confettiSvg) {
          confettiSvg.removeChild(shape);
        }
      }, ttl);
    }
  }

  function createRandomShape() {
    const r = Math.random();
    if (r < 0.34) return document.createElementNS(svgNamespace, "rect");
    if (r < 0.67) return document.createElementNS(svgNamespace, "polygon");
    return document.createElementNS(svgNamespace, "circle");
  }

  /**
   * @param {number} min
   * @param {number} max
   */
  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  /**
   * @param {number} value
   */
  function randomSigned(value) {
    return Math.random() < 0.5 ? -value : value;
  }
})();
