// Stops the page scrolling behind an open menu or dialog. Counted, so when
// two are open at once (the mobile menu and the cookie preferences, say),
// closing one doesn't unlock scrolling under the other.

let locks = 0;

/** Locks page scrolling and returns the function that releases this lock.
 *  Calling the release more than once is harmless. */
export function lockScroll(): () => void {
  locks += 1;
  document.documentElement.style.overflow = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.documentElement.style.overflow = "";
  };
}
