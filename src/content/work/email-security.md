---
title: Email that is hard to fake and hard to leak
claim: How I harden the system every business runs on, against impersonation coming in and data going out.
evidence: Sender authentication moved to reject in stages, look-alike domains watched, sensitive mail encrypted without anyone having to remember, and forwarding limited to the people whose job it is.
kind: Email security
art: letter
artAlt: Linocut of a folded letter closed with a large red wax seal
frameworks:
  - Sender authentication
  - Anti-phishing
  - Automatic encryption
  - Mail flow rules
order: 2
fresh: true
related:
  - mandatory-mfa-and-the-migration-account
---

## The problem

Payment fraud rarely needs malware. It needs one believable email to the right person in finance. The other loss is quieter: a quote, a customer list or a bank form sent to a personal address on somebody's last afternoon.

## Coming in

- **Prove who sent it.** SPF, DKIM and DMARC. I start DMARC in reporting mode, find the forgotten senders such as the invoicing tool and the newsletter, fix each one, then move to quarantine and to reject.
- **Protect names as well as domains.** Rules for messages that use an executive's name from an outside address, and for domains one letter away from ours or a supplier's.
- **Close the old doors.** Sign-in methods that cannot do MFA are blocked for everyone.
- **Check the links twice.** Once on arrival and again on click, because the page can change in between.

DMARC protects your own domain from being forged. It does nothing about a look-alike that somebody else registered, so that needs its own watch.

## Going out

| Rule: | Applies to: | Why: |
|---|---|---|
| Encrypt automatically when it sees bank or identity data | Everyone | People forget, rules do not |
| Encrypt by default | Finance and purchasing | That is where the fraud lands |
| Block automatic forwarding outside | Everyone | An attacker's favourite way to stay |
| Limit sending on from shared team mailboxes | Everyone except named people | Shared access should not mean shared exits |
| Flag unusual volume | Everyone | Leavers and stolen accounts look alike here |

*Each rule runs in reporting mode first. The report shows which honest habits it would break.*

## The part no rule covers

A change of bank details is confirmed by phone, on a number we already had. That one habit beats every filter I have configured.

## What an auditor can open

The published DNS records, the export of the mail rules, the quarantine report, a sample of encrypted messages and the training record. PCI DSS asks for automated protection against phishing in requirement 5.4.1. ISO/IEC 27001 and SOC 2 ask the same question in other words, and the [crosswalk](/frameworks/) lines them up.
