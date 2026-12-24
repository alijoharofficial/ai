// Inlined into <head> before first paint — no imports, no React.
// Sets data-theme on <html> and adds .theme-ready after so CSS transitions
// only fire on subsequent theme changes, never on initial load.
export const THEME_SCRIPT = `(function(){
  var t = localStorage.getItem('aj_theme') || 'system';
  var root = document.documentElement;
  if (t === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else if (t === 'light') {
    root.setAttribute('data-theme', 'light');
  }
  // 'system' — no attribute; CSS media query handles it
  // Add theme-ready after a rAF so transitions engage only after first paint
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      root.classList.add('theme-ready');
    });
  });
})();`
