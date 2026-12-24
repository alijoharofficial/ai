// Inlined into <head> as a raw script to prevent theme flash on load.
// Must be pure JS with no imports — it runs before React hydrates.
export const THEME_SCRIPT = `(function(){
  var t=localStorage.getItem('aj_theme')||'system';
  if(t==='dark')document.documentElement.setAttribute('data-theme','dark');
  else if(t==='light')document.documentElement.setAttribute('data-theme','light');
  // 'system' — no attribute; CSS media query handles it
})();`
