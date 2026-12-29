/* Author: Ahmad Shaukat
   Runs before first paint and marks JavaScript as available. External file so the
   Content-Security-Policy can keep script-src 'self'. */
document.documentElement.setAttribute('data-js', '');
/* Preview only: the inner pages follow the look picked last on the home page. */
try {
  if (location.pathname === '/') sessionStorage.setItem('look', '1');
  else if (location.pathname === '/modern/') sessionStorage.setItem('look', '2');
  else if (sessionStorage.getItem('look') === '2') document.documentElement.setAttribute('data-look', '2');
} catch (e) {}
