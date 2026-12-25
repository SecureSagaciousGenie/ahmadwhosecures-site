---
title: "Block it, and they'll use their own phone"
claim: Restricting software, storage, phones and AI tools in a sales business where people still need to get work done.
evidence: Software installs, admin rights, USB storage, phone access by tier, outbound mail and approved AI tools.
kind: Zero trust workplace
art: lockdown
artAlt: Linocut of a guard dog with a red collar sitting in front of a heavy closed door
built:
  - Phone access tiers
  - App control rules
  - USB block
frameworks:
  - Application control
  - Access tiers
  - Data loss prevention
  - AI governance
order: 5
related:
  - mandatory-mfa-and-the-migration-account
---

Most of what an attacker needs is something an ordinary user can already do, like running a download, approving a prompt or forwarding a file. Blocking all of it doesn't work in a sales business. People move to their personal phones, and then I can't see any of it. So before I add a control, I try to work out how people will get round it.

## Phone access

This is an example and not anyone's real list.

| Tier: | Who: | What they get on a phone: |
|---|---|---|
| One | Leadership | Full mail, chat and files in managed apps |
| Two | Staff who work away from a desk | Mail and chat, nothing saved to the phone |
| Three | Everyone else | No company data |

*Phone access in three tiers.*

I keep it to three because managers have to be able to explain it to their own teams.

## Laptops

- Software comes from a company catalog. Installers are blocked, and so is anything that runs from a user's own profile folder.
- Permanent admin rights are removed. When support needs a local password, it's unique to that laptop and changes after use.
- USB storage is blocked, and that includes a phone on a cable. I test it with a real phone, because the console can say a policy has applied when the laptop still lets the phone through.
- Browser extensions come from a short approved list.

New rules start in audit mode. I look at who would have been blocked, sort out the legitimate cases and then switch the rule on.

## Outbound data

Finance and purchasing get stricter rules than other teams, because payment fraud is usually aimed at them. Sensitive mail is encrypted automatically, and only named people can send to outside addresses from a shared mailbox. There's more on this in [email security](/work/email-security/).

## AI tools

Staff will use AI tools whatever the policy says, so I'd rather give them an approved one. The policy covers what may go into a prompt and who may build agents. Other tools are blocked, with a one-line reason. The detail is in [data controls for an AI assistant](/work/ai-assistant-data-controls/).

## What helps it stick

Tell people before a change goes live. Keep every exception on one list, including the ones for senior people, with an owner and an end date on each. I go through that list once a month.
