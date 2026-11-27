// Spotlight: while the cursor is on one of a group's items, items fade with distance from it.
// Mark a container with data-spotlight="<item selector>"; each item gets a --a (0..1)
// CSS variable that its styles use for text/border brightness.
const MIN = 0.45;      // brightness of the farthest items (higher = softer)
const RADIUS = 360;    // px over which brightness falls to MIN (larger = softer)

export function initSpotlights(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((group) => {
    const sel = group.dataset.spotlight!;
    const items = [...group.querySelectorAll<HTMLElement>(sel)];
    const clear = () => items.forEach((el) => el.style.removeProperty("--a"));

    group.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      if (!(e.target as Element).closest(sel)) return clear();
      for (const el of items) {
        const r = el.getBoundingClientRect();
        // distance to the item's nearest edge, so big cards aren't penalised for their size
        const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
        const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
        el.style.setProperty("--a", String(Math.max(MIN, 1 - Math.hypot(dx, dy) / RADIUS)));
      }
    });
    group.addEventListener("pointerleave", clear);
  });
}
