---
title: Moving the company's email while everyone is using it
claim: How I plan a cloud mail and file migration in phases, handle oversized mailboxes and leavers, and set up sign-in policy on the new side.
evidence: Phases, mailbox grouping, the migration account, size forecasts, write limits, old sign-in methods and the cutover.
kind: Migration
art: migration
artAlt: Linocut of a goose in flight carrying a red envelope in its beak
built:
  - Phased cutover
  - Sign-in policies
  - Size forecast
frameworks:
  - Phased cutover
  - Identity baseline
  - Mail and file migration
  - Rollback planning
order: 8
related:
  - migration-forecast-is-not-mailbox-size
  - mandatory-mfa-and-the-migration-account
---

People don't stop using email while you move it. For a while both systems are live, and most of the planning goes into making sure nobody has to think about which one they're on.

## What sets the date

It's usually one of two things. Either the provider is retiring an interface that the migration tool depends on, or a compliance deadline depends on the new environment. In the second case I build the identity and device controls on the new side from the start, because anything added to the old side has to be done again.

## How I run it

I plan the work in phases and check each one before starting the next. I do the configuration on both sides myself. Field work, such as exporting data or rebuilding laptops, has one named owner per task.

- All company domains route into one tenant.
- Mailboxes are split into projects for primary, shared and archive data. The oversized ones get their own project, so they don't hold up everyone else.
- Leavers' mailboxes that still receive mail become shared mailboxes, with permissions and retention set.
- People move to rebuilt laptops in rotation. Anyone still waiting works in the browser.

## Problems to plan for

**The migration account.** It signs in without a person, so a tenant that forces MFA on every admin will stop it. I replace the default protections with my own set of policies and a narrow, temporary exclusion. The steps are in [this article](/writing/mandatory-mfa-and-the-migration-account/).

**Size forecasts.** The tool may forecast far more data than the old system reports, because labels turn into folders. I [measure the difference](/writing/migration-forecast-is-not-mailbox-size/) before planning the cutover.

**Write speed.** Providers can relax throttling so that passes stop failing, but the rate per mailbox is still capped. I plan the large mailboxes around that limit.

**Old sign-in methods.** Any system that reads a mailbox with a stored password will break at cutover. I look for those weeks ahead, give each one an owner and ask its developer what it supports.

## Cutover

I do it on a Friday evening, with a written order of steps and a fallback date agreed beforehand. The old service stays on until all the files have moved and people have checked their own data.
