---
title: From unmanaged laptops to a known baseline
claim: Bringing a fleet of self-managed laptops under control with audited, repeatable scripts, then tying access to role, location and device.
evidence: Read-only audits before any change, versioned remediation scripts, upgrade readiness sorted into ready, pending and blocked, and access tiers that report before they enforce.
kind: Endpoint and identity
art: endpoint
artAlt: Linocut of an open laptop with a large old key hanging on a red ribbon
frameworks:
  - Remote management
  - Scripted remediation
  - Device compliance
  - Access policy
order: 10
related:
  - mandatory-mfa-and-the-migration-account
---

## The problem

A common starting point: laptops nobody manages centrally, admin rights for every user, software installed by whoever needs it, and access to mail and files that does not depend on who you are, where you are or what you are using.

## Audit before change

Every remediation starts as a read-only script. It collects local administrators, installed software, remote-access tools, the operating system edition, hardware security state and upgrade readiness. Only after I have read the numbers does anything change.

An admin audit usually shows why privilege drift comes back. With no central authority, nothing takes admin rights away again, so every fix decays. That is the argument for enrolling devices properly over cleaning by script for ever.

## Remediation

The scripts are versioned, log every action and are safe to run twice. They:

- remove unapproved remote-access tools, consumer VPNs and browsers
- rename devices to one convention
- sort upgrade readiness into ready, pending and blocked, with the reason
- collect the hardware identifiers needed for automatic enrollment
- set a unique local admin password for each device and keep it in the vault

## Tiered access

Access becomes a function of role, location and device. The more sensitive the role, the tighter the rules.

Location rules fit people who stay put. For people who travel, a country list locks them out at the worst moment, so their access rests on a compliant device, MFA and sign-in risk.

New rules report first, so the log shows who a rule would block before it blocks anyone. The [sign-in panel on the home page](/#signin) shows how the policies combine.
