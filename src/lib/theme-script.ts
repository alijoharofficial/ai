// Inlined into <head> before first paint — no imports, no React.
// Sets data-theme on <html> and adds .theme-ready after so CSS transitions
// only fire on subsequent theme changes, never on initial load.
export const THEME_SCRIPT = `(function(){
  var root = document.documentElement;
  var stored;
  try { stored = localStorage.getItem('aj_theme') || 'system'; } catch(e) { stored = 'system'; }

  function applyTheme(t) {
    var isDark;
    if (t === 'dark') {
      isDark = true;
    } else if (t === 'light') {
      isDark = false;
    } else {
      isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    // Set color-scheme so browser chrome (scrollbars, inputs) matches immediately
    root.style.colorScheme = isDark ? 'dark' : 'light';
  }

  applyTheme(stored);

  // In system mode, follow OS changes live
  if (stored === 'system' && window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
      try {
        if ((localStorage.getItem('aj_theme') || 'system') === 'system') {
          root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
          root.style.colorScheme = e.matches ? 'dark' : 'light';
        }
      } catch(err) {}
    });
  }

  // Add theme-ready after a rAF so transitions engage only after first paint
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      root.classList.add('theme-ready');
    });
  });
})();`
