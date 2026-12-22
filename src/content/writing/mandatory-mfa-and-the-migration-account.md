---
title: "When mandatory MFA stops your migration account"
description: "A migration account cannot answer an MFA prompt. How I replaced a tenant's default protections with five narrow access policies without weakening it."
date: 2026-10-12
updated: 2026-12-22
order: 2
topics:
  - Identity
  - Access policy
  - MFA
  - Migration
---

Halfway through setting up a mail migration, the connection to the destination stopped verifying. The error said the account had to enroll in MFA. The fix was not a setting in the migration tool. It was the tenant's identity baseline.

## Why it fails

The tenant was new and ran the provider's default security settings. Those force every admin through MFA at each sign-in. A migration tool signs in on its own, with nobody at a keyboard to answer a prompt, so an admin account under those defaults will always hit the wall.

Defaults like these are usually all or nothing. You cannot exempt one account and keep them for everyone else.

## The options

| Option: | Result: | Trade-off: |
|---|---|---|
| Enroll the migration account in MFA | People can sign in with it | The tool still cannot answer a prompt |
| Turn the defaults off and stop there | Migration works | No MFA anywhere, which is not acceptable |
| Replace the defaults with your own policies and a scoped exclusion | Migration works and the tenant is stronger | The exclusion is a gap you have to manage |

## The baseline

Five policies replaced the defaults. Each does one job, so a log entry points at one policy and not at a bundle.

| Policy: | Applies to: | Control: |
|---|---|---|
| Require MFA | Everyone | MFA |
| Require MFA for admins | Privileged roles | MFA |
| Block old sign-in protocols | Everyone | Block |
| Block device code sign-in | Everyone | Block |
| Require MFA for admin portals | Everyone | MFA |

*Five narrow policies cover what the defaults covered, and each can be tightened on its own.*

The admin policies overlap with the first one on purpose. When the tenant later moves to tiered access and the first policy is split by group, admins keep their own MFA rule and do not depend on the split being right.

## Emergency accounts and exclusions

Two emergency accounts sit outside every policy through one group. They have MFA registered, and their credentials are held offline.

Exclusions go through groups named for their purpose, never through individual people on a policy. A reviewer can read the intent from the group name, and an assessor can see exactly who is outside each control.

## Order of operations

1. Create the emergency accounts, register MFA and test a sign-in.
2. Create the exclusion groups.
3. Build all five policies in report-only and read the results.
4. In one change window, switch the defaults off and the policies on.
5. Test the migration connection again.

Steps 4 and 5 took minutes. The point of steps 1 to 3 is that nobody is locked out during them.

## Managing the exclusion

An excluded account is a gap, so it gets compensating controls:

- no licence, no mailbox and a single admin role
- a long random password, held in the vault and used only by the tool
- excluded only from the policies it cannot satisfy
- sign-in log review during the project
- a removal date in the change record

The vendor could not give fixed addresses to restrict the account to. That is a real weakness, and the reason the review and the removal date matter.

## Result

The first trial pass completed with no errors on the day of the change. The tenant came out with an explicit baseline it can build on.
