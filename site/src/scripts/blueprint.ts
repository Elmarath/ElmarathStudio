// Draws ```blueprint graphs: Unreal's copied node text, shown as the real node
// graph. The viewer (large) loads only on pages that have one, once the page is
// idle. Until then the text itself shows, collapsed.
//
// Input works like blueprintUE: drag to move around (any button, or Ctrl+drag
// on a Mac), Ctrl + scroll or a trackpad pinch to zoom, and plain scrolling
// still scrolls the page. Fullscreen turns plain scrolling into zoom.
interface Viewer extends HTMLElement {
  scrollDelta(x: number, y: number, smooth?: boolean): void;
  setFocused(value?: boolean): void;
  template?: { centerContentInViewport(smooth: boolean): void; viewportSize: number[]; viewportElement?: HTMLElement };
}

function mount(figure: HTMLElement) {
  figure.querySelector('ueb-blueprint')?.remove();
  const source = figure.querySelector('pre')?.textContent ?? '';
  // The viewer reads its template when the element is created, so the text goes in the markup.
  const text = source.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // Bigger graphs start further zoomed out, so more of them is in view.
  const nodes = (source.match(/^\s*Begin Object/gm) ?? []).length;
  const zoom = nodes > 30 ? -6 : nodes > 15 ? -4 : -3;
  const holder = document.createElement('div');
  holder.innerHTML = `<ueb-blueprint data-zoom="${zoom}"><template>${text}</template></ueb-blueprint>`;
  const graph = holder.firstElementChild as Viewer;
  figure.prepend(graph);
  figure.dataset.drawn = '';

  // The nodes are placed a moment after the element starts; then frame them.
  const frame = () => {
    const t = graph.template;
    // Safari can't report the viewer's size the way the library asks (devicePixelContentBoxSize),
    // so it would centre on an empty viewport. Give it the size.
    if (t?.viewportElement && !('devicePixelContentBoxSize' in ResizeObserverEntry.prototype)) {
      const box = t.viewportElement.getBoundingClientRect();
      t.viewportSize[0] = box.width;
      t.viewportSize[1] = box.height;
    }
    t?.centerContentInViewport(false);
  };
  setTimeout(frame, 500);
  setTimeout(frame, 1500);

  // Moving around: drag anywhere that isn't a control.
  graph.addEventListener(
    'mousedown',
    (e) => {
      if ((e.target as Element).closest('input, button, select, textarea, a')) return;
      e.preventDefault();
      e.stopPropagation();
      let x = e.clientX;
      let y = e.clientY;
      graph.classList.add('panning');
      const move = (m: MouseEvent) => {
        graph.scrollDelta(-(m.clientX - x), -(m.clientY - y));
        x = m.clientX;
        y = m.clientY;
      };
      window.addEventListener('mousemove', move);
      window.addEventListener(
        'mouseup',
        () => {
          window.removeEventListener('mousemove', move);
          graph.classList.remove('panning');
        },
        { once: true },
      );
    },
    true,
  );
  graph.addEventListener('contextmenu', (e) => e.preventDefault(), true);

  // Zooming: only with Ctrl (or a pinch), unless in fullscreen. Otherwise the page scrolls.
  let hintTimer = 0;
  graph.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey || document.fullscreenElement === figure) {
        // The viewer only listens for zoom while it has focus; it takes it here.
        graph.setFocused(true);
        return;
      }
      e.stopPropagation();
      figure.dataset.hint = '';
      clearTimeout(hintTimer);
      hintTimer = window.setTimeout(() => delete figure.dataset.hint, 1200);
    },
    true,
  );
}

export function drawBlueprints(signal: AbortSignal) {
  const figures = [...document.querySelectorAll<HTMLElement>('figure.blueprint[data-blueprint]')];
  if (figures.length === 0) return;

  const draw = async () => {
    await Promise.all([import('ueblueprint'), import('ueblueprint/dist/css/ueb-style.min.css')]);
    if (signal.aborted) return;
    for (const figure of figures) if (!figure.querySelector('ueb-blueprint')) mount(figure);
  };
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
  idle(() => void draw());

  // Fullscreen and Reset buttons.
  const click = (e: MouseEvent) => {
    const button = (e.target as Element).closest<HTMLElement>('[data-bp-action]');
    const figure = button?.closest<HTMLElement>('figure.blueprint');
    if (!button || !figure) return;
    if (button.dataset.bpAction === 'reset') mount(figure);
    else if (document.fullscreenElement === figure) void document.exitFullscreen();
    else void figure.requestFullscreen?.();
  };
  // Entering or leaving fullscreen changes the size: frame that graph again.
  let last: Element | null = null;
  const refit = () => {
    const figure = document.fullscreenElement ?? last;
    last = document.fullscreenElement;
    if (figure instanceof HTMLElement && figure.dataset.drawn !== undefined) mount(figure);
  };
  document.addEventListener('click', click);
  document.addEventListener('fullscreenchange', refit);
  signal.addEventListener('abort', () => {
    document.removeEventListener('click', click);
    document.removeEventListener('fullscreenchange', refit);
  });
}
