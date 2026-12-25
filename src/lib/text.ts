// Author: Ahmad Shaukat
// Lowercase the first letter, unless the word is an acronym such as USB.
export const lower = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
// ['Prompt rules', 'USB block'] becomes "prompt rules, USB block", with or without a capital at the start.
export const inline = (items: string[], capital = true) => items.map((s, i) => (i === 0 && capital ? s : lower(s))).join(', ');
