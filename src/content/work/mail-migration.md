---
title: Moving a business between cloud suites
claim: How I move mail, files and identity from one cloud office suite to another and leave the security baseline stronger than I found it.
evidence: A phased migration with a gate at the end of each phase, oversized mailboxes in their own project, leavers handled as shared mailboxes, and a new access policy baseline with emergency accounts.
kind: Migration
art: migration
artAlt: Linocut of a goose in flight carrying a red envelope in its beak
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

## Constraints

Two things tend to drive the plan. The provider retires an old interface on a fixed date and the migration tool depends on it. And when a compliance baseline depends on the move, identity and device controls are better built on the new side than retrofitted to the old one.

## What I do

I plan the migration in phases with a gate at the end of each and own the configuration on both sides myself. Field tasks such as data extraction and laptop rebuilds each get one named owner.

- Every company domain routes into a single tenant.
- Mailboxes go in separate projects for primary, shared and archive data. The oversized ones get their own, so they cannot block everyone else.
- Leavers' mailboxes that still receive mail become shared mailboxes with permissions and retention.
- People move to freshly built laptops on a rotation. Anyone still waiting works in the browser.

## Decisions and trade-offs

**Identity mid-flight.** A migration account signs in with no person at the keyboard, so a tenant that forces MFA on every admin will stop it. I replace the default protections with a policy baseline of my own and a scoped, time-boxed exclusion. The full reasoning is in [the write-up](/writing/mandatory-mfa-and-the-migration-account/).

**Size forecasts.** The tool can forecast far more data than the source reports. The gap comes from labels turning into folders. I [measure it](/writing/migration-forecast-is-not-mailbox-size/) before planning the cutover.

**Throughput.** Providers can relax throttling, which stops a pass from aborting, but the write rate per mailbox stays capped. Large mailboxes are planned around that ceiling.

**Old sign-in methods.** Any system that reads a mailbox with a stored password is a cutover blocker. It gets a named owner and a question to its developer weeks before the weekend, not during it.

## Cutover

A Friday evening, a written order of steps, and a fallback date agreed in advance. The old service stays alive until the last file has moved and people have checked their own data.
