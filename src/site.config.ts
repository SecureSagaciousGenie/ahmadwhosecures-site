// Author: Ahmad Shaukat
// Single place for identity, links and contact details used across the site.

export const site = {
  name: 'Ahmad Shaukat',
  handle: 'ahmadwhosecures',
  role: 'Principal Information Security Engineer',
  location: 'Remote, US clients',
  url: 'https://ahmadwhosecures.is-a.dev',
  description:
    'Ahmad Shaukat runs security for a US defense contractor. Case studies, tools and articles on forensics, detection, identity, AI security and compliance with CMMC, NIST SP 800-171 and ISO 27001.',
  linkedin: 'https://www.linkedin.com/in/ahmadshkt/',
  github: 'https://github.com/SecureSagaciousGenie',
  source: 'https://github.com/SecureSagaciousGenie/ahmadwhosecures-site',
  // Leave empty to hide the email link everywhere. Set it to the address you want public.
  email: '',
};

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/writing/', label: 'Writing' },
  { href: '/check/', label: 'Audit check' },
  { href: '/tools/', label: 'Tools' },
  { href: '/about/', label: 'About' },
];
export const action = { href: '/hiring/', label: 'Hire me' };
