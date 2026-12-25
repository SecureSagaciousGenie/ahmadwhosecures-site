# ahmadwhosecures-site

Author: Ahmad Shaukat

Source for [ahmadwhosecures.is-a.dev](https://ahmadwhosecures.is-a.dev): vendor-neutral case studies and articles on security engineering. Built with Astro as a fully static site. Fonts are self-hosted, no third-party origin is contacted and every page works with JavaScript blocked.

## Structure

| Path: | Holds: |
|---|---|
| `src/site.config.ts` | Name, role, links and the optional public email |
| `src/content/work/` | Case studies; `fresh: true` puts one on the home page; `art` names its illustration |
| `src/content/writing/` | Articles |
| `src/pages/` | Page templates. `audits`, `msps` and `hiring` are written for one visitor each; `resume` has its own print styles |
| `src/components/` | Header, footer, case list, evidence trail, sign-in panel, search and the rest. `AskMe` holds the questions visitors should ask me, with where to check each answer |
| `src/lib/signin.ts` | The example sign-in policy set and its evaluation |
| `src/lib/check.ts` | The eight audit check questions, in the order to fix them |
| `src/lib/profile.ts` | Experience, skills and education for the About and Resume pages |
| `src/lib/crosswalk.ts` | The control crosswalk; `npm run crosswalk` rebuilds its CSV |
| `src/lib/access.ts` | The sample identity model behind the access grid |
| `public/samples/identity/` | Sample evidence pack. Invented data; rebuild the zip after editing a file |
| `src/scripts/app.ts` | The client script: progressive enhancement, see below |
| `src/styles/global.css` | All styling and design tokens |
| `public/_headers` | Security headers for Cloudflare Pages |
| `public/.well-known/security.txt` | Security contact (RFC 9116); renew `Expires` before April 2027 |
| `public/me/portrait.webp` | Optional portrait. Pages show it when the file exists |
| `public/art/` | Two-ink illustrations and the mark, as SVG. `hero-beam` is separate so it can animate |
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
| Audit check counts the answers and copies the list of gaps | The questions and the tip under each one |
| Access grid explains the selected cell | The full grid and one explained example |
| Search: Ctrl+K, Cmd+K or / | Navigation links only |
| Copy buttons on code blocks, reading progress, section highlighting | Plain code blocks and section list |

When the visitor's system asks for reduced motion, nothing slides: the hero name cross-fades and the beam fades in. Page changes use cross-document view transitions in browsers that support them, so there is no client-side router.

## Design

| Element: | Choice: |
|---|---|
| Colour | Two inks on newsprint: black and vermilion. One theme |
| Type | Hepta Slab (headlines), Libre Franklin (text), JetBrains Mono (code and file names) |
| Illustration | Linocut style, generated from my prompts with an image model, then traced to vector |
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

A new case study is a Markdown file in `src/content/work/` with the frontmatter fields used by the existing files. `kind` labels the work. Client work leaves out `status`, `statusNote` and `period`, so no case describes what an employer has or has not finished; only public work such as an open-source tool sets `status: Shipped`. `order` sets its position in the ledger and its CF number.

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
