---
title: When every laptop user is an admin
claim: Auditing laptops that nobody manages, cleaning them up with scripts and tying access to role, location and device.
evidence: Read-only audits, clean-up scripts, upgrade readiness and access tiers that run in report mode first.
kind: Endpoint and identity
art: endpoint
artAlt: Linocut of an open laptop with a large old key hanging on a red ribbon
built:
  - Read-only audit script
  - Clean-up scripts
  - Access tiers
frameworks:
  - Remote management
  - Scripted remediation
  - Device compliance
  - Access policy
order: 10
related:
  - mandatory-mfa-and-the-migration-account
---

A common starting point is laptops with no central management. Every user is an admin, people install what they need, and mail and files open from any device in any country.

## Audit first

The first script I run only reads. It collects local administrators, installed software, remote-access tools, the operating system edition, hardware security state and upgrade readiness. I go through the results before changing anything.

The admin audit often shows why the problem keeps coming back. Without central management, once someone is given admin rights they keep them. A script can clean that up, but the rights creep back, so the lasting fix is to enroll the devices.

## Clean-up scripts

The scripts are versioned, log every action and are safe to run twice. They:

- remove unapproved remote-access tools, consumer VPNs and browsers
- rename devices to one convention
- sort laptops into ready, pending and blocked for the upgrade, with the reason
- collect the hardware identifiers needed for automatic enrollment
- set a unique local admin password on each device and store it in the vault

## Access by role, location and device

The more sensitive the role, the tighter the rules. Location rules suit people who work from one place. People who travel get locked out by a country list, so for them I rely on a compliant device, MFA and sign-in risk.

New rules run in report mode first, and the log shows who they would have blocked. There's a [sign-in example](/samples/sign-in/) where you can try different combinations.
