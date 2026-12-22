---
title: Building a CMMC and NIST SP 800-171 program
claim: How I build a security and compliance program for a small defense supplier. Scope comes first, then controls, then an evidence trail an assessor can follow.
evidence: A small enclave for controlled information, the Level 1 practice set on the commercial side, a security plan written against NIST SP 800-171, and an ISO/IEC 27001 management system fed by the same evidence.
kind: Compliance program
art: program
artAlt: Linocut of three heavy ledgers tied with string and a red ribbon
frameworks:
  - CMMC Level 1 and Level 2
  - NIST SP 800-171
  - DFARS 252.204-7012
  - ISO/IEC 27001:2022
order: 7
related:
  - mandatory-mfa-and-the-migration-account
  - single-node-siem-decisions
---

## The problem

Defense primes push CMMC requirements down their supply chains. A small supplier rarely has budget for a compliance team, and moving the whole business into a government cloud would break how sales and operations work.

The timetable moves too. Phase 2, which would have made third-party Level 2 assessments a routine condition of award, was due on 10 November 2026. The Department suspended it on 13 July 2026 and had announced no new date when I last checked in December 2026. Self-assessments still apply, and so does DFARS 252.204-7012. I would not slow down. A self-assessment is a signed statement, and the evidence behind it has to exist whoever checks it.

## Scope first

The biggest cost lever is scope, so I fix the boundary before building controls.

Most staff never need to touch controlled unclassified information (CUI). The commercial side gets the Level 1 practice set, plus Level 2 capability where it costs nothing extra. CUI goes into an enclave: an encrypted store used by a small number of approved users. My reading is that this keeps the Level 2 boundary to the enclave and the people who use it. That reading has to hold up in front of an assessor, so the rationale goes into the security plan and does not stay in my head.

| Zone: | Handles CUI: | Built to: |
|---|---|---|
| Commercial environment | No | Level 1, with Level 2 capability where free |
| Enclave | Yes | Level 2, NIST SP 800-171 |
| Security tooling | No, but it protects the rest | Documented in the service provider register |

*Only one zone carries the full Level 2 burden.*

## Level 1 on the commercial side

Level 1 is the 15 basic safeguarding requirements of FAR 52.204-21. In practice: unique accounts with MFA, old sign-in protocols blocked, no standing local admin rights, control over remote-access tools, and central malware protection and patching. Most of it can land as a side effect of work the business needs anyway, such as a [mail migration](/work/mail-migration/) or an [endpoint baseline](/work/endpoint-baseline/).

## The security plan and the evidence trail

I write the plan against NIST SP 800-171 Rev 2, the revision CMMC Level 2 references. I also record the Rev 3 organization-defined parameters now, so a later move is an edit and not a rewrite.

Every requirement traces from the plan, to the policy, to the implementation, to an artifact an assessor can open. Two registers sit beside it that small suppliers often leave until the week of the assessment:

- a service provider register, with a responsibility matrix for each service in or near scope
- a cryptography sheet, listing the validation certificate number for every module the plan relies on

## ISO/IEC 27001:2022

The same evidence feeds an ISO/IEC 27001 management system. One implementation should satisfy the CMMC practice, the 800-171 requirement and the Annex A control together. Internal audit follows ISO 19011 guidance, with a written authorization record for the auditor.

## Where programs fail

In my experience, assessments test traceability more than tooling. The failure points are a plan that does not match the policy, a policy that does not match the system, a missing provider register, admin separation tested in only one direction, and encryption claims with no certificate number behind them.
