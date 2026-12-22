---
title: Locking down a workplace people still have to work in
claim: How I tighten laptops, phones, data and AI tools in a business that sells for a living, without teaching everyone to work around security.
evidence: Allow-listed software, no local admin, removable storage blocked, phone access by tier, encrypted mail for finance teams, and a short list of approved AI tools with data rules on what may go into a prompt.
kind: Zero trust workplace
art: lockdown
artAlt: Linocut of a guard dog with a red collar sitting in front of a heavy closed door
frameworks:
  - Application control
  - Access tiers
  - Data loss prevention
  - AI governance
order: 3
fresh: true
related:
  - mandatory-mfa-and-the-migration-account
---

## The problem

Attackers get in through what people are allowed to do: run a download, approve a prompt, forward a file. Block everything and the sales team will use a personal phone, which is worse, because now nobody can see it.

So the question I ask of each control is what people will do instead.

## Tiers that people can remember

An example, not anyone's actual list:

| Tier: | Who: | What they get on a phone: |
|---|---|---|
| One | Leadership | Full mail, chat and files in managed apps |
| Two | Staff who work away from a desk | Mail and chat, nothing saved to the phone |
| Three | Everyone else | No company data |

*Three tiers fit in one sentence each. If a manager cannot explain the rule, the exceptions will pile up.*

## On the laptop

- Software comes from a company catalogue. Installers and anything running out of a user's own profile are blocked.
- Nobody has standing admin rights. When support needs a local password it is unique to that machine and changes after use.
- Removable storage is blocked, phones on a cable included. I check that one by hand, because it is where the policy and reality tend to differ.
- Browser extensions come from a short approved list.

Every rule starts in audit. The log shows who it would have stopped, I fix the legitimate cases, then I enforce.

## Data that should not leave

Finance and purchasing get stricter handling than everyone else, since that is where payment fraud lands. Sensitive outbound mail is encrypted automatically. Sending on from a shared team mailbox to the outside is limited to the people whose job it is.

## AI tools

Staff will use AI. The policy says which tools are approved, what may go into a prompt and who may build agents. The rest are blocked, and the reason is written down in one line. I also check what an approved assistant can search. An assistant that can read every file its user can open will find the ones nobody meant to share.

## What I would do again

Tell people before the change, not after. Give leadership the same rules in writing. Keep a list of exceptions with an owner and an end date, and read it every month.
