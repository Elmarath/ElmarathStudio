// Draws ```blueprint graphs: Unreal's copied node text, shown as the real node
// graph (pan, zoom, read-only). The viewer (large) loads only on pages that
// have one, once the page is idle. Until then the text itself shows, collapsed.
export function drawBlueprints(signal: AbortSignal) {
  const figures = document.querySelectorAll<HTMLElement>('figure.blueprint[data-blueprint]');
  if (figures.length === 0) return;
  const draw = async () => {
    await Promise.all([import('ueblueprint'), import('ueblueprint/dist/css/ueb-style.min.css')]);
    if (signal.aborted) return;
    for (const figure of figures) {
      if (figure.querySelector('ueb-blueprint')) continue;
      const source = figure.querySelector('pre')?.textContent ?? '';
      // The viewer reads its template when the element is created, so the text goes in the markup.
      const holder = document.createElement('div');
      const text = source.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      // Bigger graphs start further zoomed out, so more of them is in view.
      const nodes = (source.match(/^\s*Begin Object/gm) ?? []).length;
      const zoom = nodes > 30 ? -6 : nodes > 15 ? -4 : -3;
      holder.innerHTML = `<ueb-blueprint data-zoom="${zoom}"><template>${text}</template></ueb-blueprint>`;
      const graph = holder.firstElementChild!;
      figure.prepend(graph);
      // The nodes are placed a moment after the element starts; then frame them.
      setTimeout(() => (graph as unknown as { template?: { centerContentInViewport(smooth: boolean): void } }).template?.centerContentInViewport(false), 800);
      figure.dataset.drawn = '';
    }
  };
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
  idle(() => void draw());
}
