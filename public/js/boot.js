/* Author: Ahmad Shaukat
   Runs before first paint and marks JavaScript as available. External file so the
   Content-Security-Policy can keep script-src 'self'. */
document.documentElement.setAttribute('data-js', '');
