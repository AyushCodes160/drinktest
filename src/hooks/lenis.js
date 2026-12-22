// The page's Lenis instance, for code that has to pause smooth scrolling (the mobile menu
// locks the page behind it). Null when reduced motion turns Lenis off.
export const lenisRef = { current: null };

// Stops the page from scrolling (Lenis and native), or lets it scroll again.
export function lockScroll(locked) {
  const root = document.documentElement;
  if (locked) {
    lenisRef.current?.stop();
    root.style.overflow = 'hidden';
  } else {
    root.style.overflow = '';
    lenisRef.current?.start();
  }
}
