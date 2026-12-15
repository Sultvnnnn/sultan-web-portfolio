"use client";

export default function ThemeTransitionStyles() {
  return (
    <style jsx global>{`
      .hide-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .hide-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
      ::view-transition-group(root) {
        animation-duration: 400ms;
      }
      ::view-transition-old(root),
      ::view-transition-new(root) {
        animation: none;
        mix-blend-mode: normal;
        /* Keep the snapshots on their own compositor layer: the clip-path sweep then
           only repaints that layer instead of forcing a full-page repaint per frame. */
        will-change: clip-path;
        contain: paint;
        backface-visibility: hidden;
      }

      /* While the sweep runs, every CSS colour/transform transition in the page would
         animate at the same time and compete for the same frames. Freezing them makes
         the new theme appear atomically under the clip-path reveal. */
      [data-theme-transition] *,
      [data-theme-transition] *::before,
      [data-theme-transition] *::after {
        transition-duration: 0s !important;
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-delay: 0s !important;
      }

      @keyframes theme-expand {
        from {
          clip-path: circle(0px at var(--theme-x) var(--theme-y));
        }
        to {
          clip-path: circle(
            var(--theme-radius) at var(--theme-x) var(--theme-y)
          );
        }
      }
      @keyframes theme-shrink {
        from {
          clip-path: circle(
            var(--theme-radius) at var(--theme-x) var(--theme-y)
          );
        }
        to {
          clip-path: circle(0px at var(--theme-x) var(--theme-y));
        }
      }

      [data-theme-transition="expand"]::view-transition-old(root) {
        z-index: 1;
        animation: none;
      }
      [data-theme-transition="expand"]::view-transition-new(root) {
        z-index: 2;
        animation: theme-expand 400ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      [data-theme-transition="shrink"]::view-transition-old(root) {
        z-index: 2;
        animation: theme-shrink 400ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      [data-theme-transition="shrink"]::view-transition-new(root) {
        z-index: 1;
        animation: none;
      }
    `}</style>
  );
}
