---
title: "When mandatory MFA stops your migration account"
description: "The migration account was asked for MFA, and there's nobody at its keyboard to answer. How I got it working with five access policies and one temporary exclusion."
date: 2026-10-12
updated: 2026-12-22
order: 2
topics:
  - Identity
  - Access policy
  - MFA
  - Migration
---

Halfway through setting up a mail migration, the connection to the destination stopped verifying. The error said the account had to enroll in MFA. Nothing in the migration tool could fix that, because the cause was the tenant's default sign-in protection.

## Why it fails

The tenant was new and ran the provider's default security settings. Those force every admin through MFA at each sign-in. A migration tool signs in on its own, with nobody at a keyboard to answer a prompt, so an admin account under those defaults will always hit the wall.

Defaults like these are usually all or nothing. You can't exempt one account and keep them for the rest.

## The options

| Option: | Result: | Trade-off: |
|---|---|---|
| Enroll the migration account in MFA | People can sign in with it | The tool still cannot answer a prompt |
| Turn the defaults off and stop there | Migration works | The whole tenant loses MFA, so I ruled this out |
| Replace the defaults with your own policies and a scoped exclusion | Migration works and the tenant is stronger | The exclusion is a gap you have to manage |

## The baseline

Five policies replaced the defaults. Each one does a single job, which makes the sign-in log easier to read.

| Policy: | Applies to: | Control: |
|---|---|---|
| Require MFA | Everyone | MFA |
| Require MFA for admins | Privileged roles | MFA |
| Block old sign-in protocols | Everyone | Block |
| Block device code sign-in | Everyone | Block |
| Require MFA for admin portals | Everyone | MFA |

*Five narrow policies cover what the defaults covered, and each can be tightened on its own.*

The admin policies overlap with the first one on purpose. If the first policy is later split by group for tiered access, admins still have their own MFA rule, even if someone gets the split wrong.

## Emergency accounts and exclusions

Two emergency accounts sit outside every policy through one group. They have MFA registered, and their credentials are held offline.

Exclusions go through groups named after their purpose. I don't add individual people to a policy. That way a reviewer can tell from the group name why the exclusion exists, and can see who is in it.

## Order of operations

1. Create the emergency accounts, register MFA and test a sign-in.
2. Create the exclusion groups.
3. Build all five policies in report-only and read the results.
4. In one change window, switch the defaults off and the policies on.
5. Test the migration connection again.

Steps 4 and 5 took minutes. The first three are there so that people don't get locked out while it happens.

## Managing the exclusion

An excluded account is a gap, so it gets compensating controls:

- no license, no mailbox and a single admin role
- a long random password, held in the vault and used only by the tool
- excluded only from the policies it cannot satisfy
- sign-in log review during the project
- a removal date in the change record

The vendor couldn't give me fixed addresses to restrict the account to. That leaves a weakness, which is why I kept the log review and set a removal date.

## Result

The first trial pass completed with no errors on the day of the change. The five policies stayed on as the tenant's baseline.
