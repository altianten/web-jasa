/**
 * Menggerakkan tumpukan lapisan di halaman utama: membuka saat dimuat, miring mengikuti
 * kursor, terangkat saat labelnya disorot, dan merapat saat halaman digulir.
 *
 * Hanya `transform` dan `opacity` yang berubah, dan perhitungannya memakai waktu nyata,
 * jadi kecepatannya sama di layar 60, 90, maupun 120 Hz. Loop berhenti sendiri saat diam.
 */
const BASE_ANGLE_X = 54;
const BASE_ANGLE_Z = -45;
const TILT_X = 5;
const TILT_Z = 7;
const LAYER_GAP = 0.16;
const HIGHLIGHT_LIFT = 0.045;
const COLLAPSED_SPREAD = 0.12;

const FOLLOW_SPEED = 7;
const SETTLED_DISTANCE = 0.0005;
const MAX_FRAME_SECONDS = 1 / 20;

/** Nilai yang bergerak mulus menuju target. */
class SmoothValue {
  target: number;

  constructor(public current: number) {
    this.target = current;
  }

  get isSettled(): boolean {
    return Math.abs(this.target - this.current) < SETTLED_DISTANCE;
  }

  update(elapsedSeconds: number): void {
    const progress = 1 - Math.exp(-FOLLOW_SPEED * elapsedSeconds);
    this.current = this.isSettled
      ? this.target
      : this.current + (this.target - this.current) * progress;
  }
}

const clamp = (value: number, min = 0, max = 1): number => Math.min(max, Math.max(min, value));

export const initLayerStack = (stack: HTMLElement): void => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const labels = stack.querySelector<HTMLElement>("[data-layer-labels]");
  const layers = [...stack.querySelectorAll<HTMLElement>("[data-layer]")].map((element) => ({
    element,
    id: element.dataset.layer,
    level: Number(element.dataset.level),
    lift: new SmoothValue(0),
  }));

  const spread = new SmoothValue(COLLAPSED_SPREAD);
  const tiltX = new SmoothValue(0);
  const tiltZ = new SmoothValue(0);
  const values = [spread, tiltX, tiltZ, ...layers.map((layer) => layer.lift)];

  let stackWidth = stack.clientWidth;
  let previousTime = 0;
  let frameId = 0;

  const draw = (): void => {
    const angleX = BASE_ANGLE_X + tiltX.current * TILT_X;
    const angleZ = BASE_ANGLE_Z + tiltZ.current * TILT_Z;

    for (const { element, level, lift } of layers) {
      const height = (level * LAYER_GAP * spread.current + lift.current) * stackWidth;
      element.style.transform = `rotateX(${angleX}deg) rotateZ(${angleZ}deg) translateZ(${height}px)`;
    }
    if (labels) labels.style.opacity = String(clamp((spread.current - 0.75) / 0.25));
  };

  const animate = (time: number): void => {
    const elapsedSeconds = Math.min((time - previousTime) / 1000, MAX_FRAME_SECONDS);
    previousTime = time;
    values.forEach((value) => value.update(elapsedSeconds));
    draw();
    frameId = values.every((value) => value.isSettled) ? 0 : requestAnimationFrame(animate);
  };

  const requestDraw = (): void => {
    if (frameId) return;
    previousTime = performance.now();
    frameId = requestAnimationFrame(animate);
  };

  const updateSpread = (): void => {
    const progress = clamp(window.scrollY / window.innerHeight);
    spread.target = 1 - progress * (1 - COLLAPSED_SPREAD);
    requestDraw();
  };

  const highlightLayer = (activeId?: string): void => {
    stack.toggleAttribute("data-active", Boolean(activeId));
    for (const { element, id, lift } of layers) {
      const isActive = id === activeId;
      element.toggleAttribute("data-highlighted", isActive);
      lift.target = isActive ? HIGHLIGHT_LIFT : 0;
    }
    requestDraw();
  };

  stack.querySelectorAll<HTMLElement>("[data-layer-label]").forEach((label) => {
    const highlight = () => highlightLayer(label.dataset.layerLabel);
    const clear = () => highlightLayer();
    label.addEventListener("pointerenter", highlight);
    label.addEventListener("pointerleave", clear);
    label.addEventListener("focus", highlight);
    label.addEventListener("blur", clear);
  });

  if (matchMedia("(hover: hover)").matches) {
    window.addEventListener(
      "pointermove",
      ({ clientX, clientY }) => {
        if (window.scrollY > window.innerHeight) return;
        tiltZ.target = (clientX / window.innerWidth) * 2 - 1;
        tiltX.target = 1 - (clientY / window.innerHeight) * 2;
        requestDraw();
      },
      { passive: true },
    );
  }

  new ResizeObserver(() => {
    stackWidth = stack.clientWidth;
    draw();
  }).observe(stack);

  window.addEventListener("scroll", updateSpread, { passive: true });
  draw();
  updateSpread();
};
