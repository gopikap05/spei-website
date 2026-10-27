import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset Lenis internal scroll position immediately
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
    // Fallback for native scroll (non-Lenis)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;