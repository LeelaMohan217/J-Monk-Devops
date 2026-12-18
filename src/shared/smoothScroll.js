import Lenis from "lenis";

// One Lenis instance for the whole app. Lenis drives the native window
// scroll (no transform on a wrapper), so position: fixed chrome, window.scrollY
// and IntersectionObserver-based reveals all keep working as before.
let lenis = null;

// Each frame closes `lerp` of the distance to the target. Lenis's default 0.1
// felt too fast here, so the glide is softened to 0.07 and each wheel notch
// travels 80% of the browser's usual distance. Lower lerp is slower and
// floatier, higher is snappier.
const OPTIONS = {
  lerp: 0.07,
  wheelMultiplier: 0.8,
  smoothWheel: true,
  // Phones keep native touch scrolling and momentum.
  syncTouch: false,
  // Let scrollable children (mobile menu, dropdown lists) scroll themselves.
  allowNestedScroll: true,
  autoRaf: true,
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const startSmoothScroll = () => {
  if (lenis || prefersReducedMotion()) return lenis;
  lenis = new Lenis(OPTIONS);
  return lenis;
};

export const stopSmoothScroll = () => {
  lenis?.destroy();
  lenis = null;
};

export const getLenis = () => lenis;

// Scroll helpers that go through Lenis when it is running, so a programmatic
// scroll does not fight its animation loop, and fall back to the browser
// otherwise.
// Lenis also caps wheel scrolling at the last height it measured, which right
// after a route change is the previous page's, so a quick scroll on a longer
// page would stop short. Re-measure now and again once the new page paints.
export const scrollToTop = () => {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(0, { immediate: true, force: true });
    requestAnimationFrame(() => lenis?.resize());
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
};

// Takes a pixel target rather than handing Lenis the element: given an
// element, Lenis also applies its CSS scroll-margin-top on top of the offset,
// which would move every anchor away from where it has always landed.
//
//
// Lenis clamps every scroll to the page height it last measured. Right after a
// route change that is still the previous page's height, so a target further
// down would stop short; resize() re-measures before the glide starts.
export const scrollToElement = (el, offset = 0) => {
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  if (!lenis) {
    window.scrollTo({ top, behavior: "smooth" });
    return;
  }
  lenis.resize();
  lenis.scrollTo(top);
};

export const pauseSmoothScroll = () => lenis?.stop();
export const resumeSmoothScroll = () => lenis?.start();
