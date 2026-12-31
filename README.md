# ahmadwhosecures-site

Author: Ahmad Shaukat

Source for [ahmadwhosecures.is-a.dev](https://ahmadwhosecures.is-a.dev): vendor-neutral case studies and articles on security engineering. Built with Astro as a fully static site. Fonts are self-hosted, no third-party origin is contacted and every page works with JavaScript blocked.

## Structure

| Path: | Holds: |
|---|---|
| `src/site.config.ts` | Name, role, links and the optional public email |
| `src/content/work/` | Case studies. `built` lists three things I engineered for it, `art` names its illustration and an optional `home` block puts a short version on the home page |
| `src/content/writing/` | Articles |
| `src/pages/` | Page templates. `audits`, `msps` and `hiring` are written for one visitor each; `resume` has its own print styles |
| `src/components/` | Header, footer, case list, evidence trail, sign-in panel, search and the rest. `Sky` is the wallpaper of words behind the lighthouse and `Tabs` the audits on it, `Table` holds the five leadership questions and my answers, `DayJob` the star fort with its five duties, `Earlier` the places before it, `WorkTags` the tags on the home page |
| `src/lib/signin.ts` | The example sign-in policy set and its evaluation |
| `src/lib/audits.ts` | The audits on the lighthouse tabs and the question the beam carries for each |
| `src/lib/check.ts` | The audit check: eight questions for each kind of audit, in the order to fix them |
| `src/lib/profile.ts` | Experience, skills and education for the About and Resume pages |
| `src/lib/crosswalk.ts` | The control crosswalk; `npm run crosswalk` rebuilds its CSV |
| `src/lib/access.ts` | The sample identity model behind the access grid |
| `public/samples/identity/` | Sample evidence pack. Invented data; rebuild the zip after editing a file |
| `src/scripts/app.ts` | The client script: progressive enhancement, see below |
| `src/styles/global.css` | All styling and design tokens |
| `public/_headers` | Security headers for Cloudflare Pages |
| `public/.well-known/security.txt` | Security contact (RFC 9116); renew `Expires` before April 2027 |
| `public/me/` | The portrait in three crops, all without a background. `src/lib/face.ts` names them and `--backlight` in the styles is the light behind them |
| `public/art/` | Two-ink illustrations and the mark, as SVG. `hero-beam` is separate so it can animate, `hero-wide` carries the sea on to both sides of an ultra-wide window, `ray-*` are the questions in the beam and `sky-front` hides the words behind the tower. `sky-lamp.webp` is the light that turns |
| `public/diagrams/` | Article diagrams |
| `public/_redirects` | Old article addresses |
| `public/og.png` | Link preview image, 1200 by 630 |
| `tests/` | Scenario tests for the sign-in panel |

## What the script adds

The pages are complete as static HTML. `src/scripts/app.ts` adds the following, and each feature returns quietly when its markup is absent.

| Feature: | Without JavaScript: |
|---|---|
| Hero name flips between "Ahmad who Secures" and "Ahmad Shaukat" | Shows "Ahmad who Secures"; screen readers always get the name |
| Sign-in panel re-evaluates on every change | Shows one rendered example and the policy trace |
| Audit check counts the answers and copies the list of gaps. `/check/#pci` opens the PCI DSS questions; the other names are `any`, `iso`, `soc2`, `soc1`, `nist` and `ai` | The questions for each audit and the tip under each one |
| Access grid explains the selected cell | The full grid and one explained example |
| Search: Ctrl+K, Cmd+K or / | Navigation links only |
| Buttons that pause and move the sky; the sky also stops when it is off screen | The words drift and the light turns, unless the system asks for reduced motion |
| Copy buttons on code blocks, reading progress, section highlighting | Plain code blocks and section list |

When the visitor's system asks for reduced motion, nothing slides: the hero name cross-fades, the beam fades in and the light in the sky goes from one spot to the next while the words stay put. Page changes use cross-document view transitions in browsers that support them, so there is no client-side router.

## Design

| Element: | Choice: |
|---|---|
| Colour | Navy on white. Red marks the one thing to click or look at, and nothing else. The only blue is light: behind the portrait and in the sky. One theme |
| Type | Libre Baskerville (headlines), Libre Franklin (text), JetBrains Mono (code and file names) |
| Layout | The home page answers in this order: who I am, what I'd say in the room, the job I do now and the ones before it, what I've engineered, what an auditor will ask, how to work with me |
| Illustration | Linocut style. Some are generated from my prompts with an image model, the table, the chair, the star fort and the wide sea are drawn in code; all are traced to vector |
| Copy | Plain first-person English. No client names, no employer name and no product names, apart from Windows where the tool or article is about it |

## How a page is written

1. Open with something that just happened to the reader, or to me. The method comes after.
2. Say early what I don't know or don't have.
3. Give the useful part away before asking for anything.
4. Put a link next to every claim, so it can be checked.
5. End with one small thing to send, and say what happens after it arrives.

Titles name the problem in the words of the person who has it. The line under the title says what the page covers.

## Local build

Needs Node 22.12 or later.

```bash
npm ci
npm run dev               # http://localhost:4321
npm test                  # sign-in panel scenarios
npm run build             # output in dist/
npm run preview:headers   # serves dist/ with the headers from public/_headers
```

`preview:headers` applies the production Content-Security-Policy, so a violation shows in the browser console before it reaches Cloudflare. It drops `upgrade-insecure-requests` and HSTS, which plain-HTTP localhost cannot honour.

## Adding content

A new case study is a Markdown file in `src/content/work/` with the frontmatter fields used by the existing files. `kind` labels the work. Client work leaves out `status`, `statusNote` and `period`, so no case describes what an employer has or has not finished; only public work such as an open-source tool sets `status: Shipped`. `order` sets its position in the list.

A new article is a Markdown file in `src/content/writing/`. Set `draft: true` to keep it out of the build.

Before publishing anything about client work: describe the employer by industry, keep identifiers out (tenant and app IDs, policy names and numbers, addresses, hostnames, account and group names, headcounts, mailbox counts, dates, vendor-to-system maps and project status) and use lab data for DFIR material. The sign-in panel uses textbook policies modelled on Microsoft's published common Conditional Access policies for the same reason.

## Deploy: Cloudflare Pages

1. Cloudflare dashboard: Workers & Pages, Create, choose Pages, then import this Git repository.
2. Project name `ahmadwhosecures`, framework preset Astro, build command `npm run build`, output directory `dist`.
3. Deploy. The site goes live at `ahmadwhosecures.pages.dev`. Pushes to other branches build preview deployments at `<branch>.ahmadwhosecures.pages.dev`.

## Custom domain: is-a.dev

1. Fork [is-a-dev/register](https://github.com/is-a-dev/register) and add `domains/ahmadwhosecures.json`:

   ```json
   {
     "owner": {
       "username": "SecureSagaciousGenie"
     },
     "records": {
       "CNAME": "ahmadwhosecures.pages.dev"
     }
   }
   ```

2. Open a pull request. Merged PRs are public and cannot be retracted, so the file carries no email.
3. After the merge, attach `ahmadwhosecures.is-a.dev` to the Pages project through the Cloudflare API. is-a.dev is on the Public Suffix List, so the dashboard cannot add it. `scripts/Add-PagesCustomDomain.ps1` does this from Windows PowerShell 5.1 or PowerShell 7. It prompts for an API token scoped to Account, Cloudflare Pages, Edit; revoke the token afterwards.

   ```powershell
   .\scripts\Add-PagesCustomDomain.ps1 -AccountId YOUR_32_CHARACTER_ACCOUNT_ID
   ```
