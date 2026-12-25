---
title: The email that isn't from your boss
claim: Email security in both directions. How I stop most of the fakes, and what I do about the customer list going out the other way.
evidence: SPF, DKIM and DMARC, look-alike domains, encryption rules, forwarding limits, payment changes and what to show an auditor.
kind: Email security
art: letter
artAlt: Linocut of a folded letter closed with a large red wax seal
built:
  - Sender checks
  - Encryption rules
  - Look-alike checks
frameworks:
  - Sender authentication
  - Anti-phishing
  - Automatic encryption
  - Mail flow rules
order: 2
related:
  - mandatory-mfa-and-the-migration-account
---

Someone in finance gets a message from the boss asking them to change the bank details on a payment. It isn't from the boss. That's the first thing that worries me about business email. The second is a quote, a customer list or a bank form going out to a personal address, sometimes in somebody's last week.

## Inbound

**Sender checks.** SPF, DKIM and DMARC go on every domain, including the ones that never send mail. I'd start DMARC in reporting mode, because the reports usually turn up senders that people forgot about, like the invoicing tool or the newsletter service. Once those are fixed it can move to quarantine and then to reject.

**Impersonation.** I add rules for messages that use an executive's name from an outside address. DMARC doesn't help with a look-alike domain that someone else has registered, so I check for those separately. When I find one, I save the evidence with hashes and write up an abuse report for the registrar.

**Old sign-in methods.** Protocols that can't do MFA are blocked for everyone.

**Links.** They are checked on arrival and again on click, since the page behind a link can change after the mail is delivered.

## Outbound

| Rule: | Applies to: | Reason: |
|---|---|---|
| Encrypt when a message contains bank or identity data | Everyone | People forget to do it by hand |
| Encrypt by default | Finance and purchasing | They handle payments and supplier details |
| Block automatic forwarding to outside addresses | Everyone | It's a common sign of a taken-over mailbox |
| Limit outside sending from shared mailboxes | Everyone except named senders | Many people read those mailboxes, and few need to send from them |
| Alert on unusual volume | Everyone | It can mean a stolen account, or someone leaving with data |

*The outbound rules, who each one applies to and why.*

Each rule runs in reporting mode first. That shows which normal work it would break, and there usually is some.

## Payment changes

Some fakes will get past the mail rules. For a change of bank details I'd also want someone in finance to call a number already on file before anything is paid.

## For an auditor

I'd show the published DNS records, an export of the mail rules, the quarantine report, a sample of encrypted messages and the training record. On my reading, PCI DSS covers this in requirement 5.4.1, which asks for automated protection against phishing. ISO/IEC 27001 and SOC 2 have their own versions, and the [audit crosswalk](/frameworks/) lists them.
