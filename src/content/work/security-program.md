---
title: Where I'd start with CMMC's 110 requirements
claim: Setting the scope, writing the security plan and collecting the evidence for NIST SP 800-171 at a small defense supplier.
evidence: The enclave decision, Level 1 on the commercial side, the security plan, ISO/IEC 27001 and common failures.
kind: Compliance program
art: program
artAlt: Linocut of three heavy ledgers tied with string and a red ribbon
built:
  - CUI boundary
  - Security plan
  - Evidence map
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

Defense primes pass CMMC requirements down to their suppliers. A small supplier rarely has a compliance team, and moving the whole business into a government cloud would disrupt how sales and operations work.

The dates have moved as well. Phase 2, which would have made third-party Level 2 assessments a routine condition of award, was due on 10 November 2026. The Department suspended it on 13 July 2026, and I had not seen a new date when I last checked in December 2026. My understanding is that self-assessments and DFARS 252.204-7012 still apply. I wouldn't slow down because of the suspension. A self-assessment is a signed statement, and you need the evidence behind it either way.

## Scope

Scope drives most of the cost, so I settle the boundary before building any controls.

Most staff never need to touch controlled unclassified information (CUI). The commercial side gets the Level 1 practices, plus Level 2 capability where it costs nothing extra. CUI goes into an enclave, which is an encrypted store used by a small number of approved people. My reading is that this keeps the Level 2 boundary around the enclave and the people who use it. An assessor has to agree with that, so I write the reasoning into the security plan.

| Zone: | Handles CUI: | Built to: |
|---|---|---|
| Commercial environment | No | Level 1, with Level 2 capability where free |
| Enclave | Yes | Level 2, NIST SP 800-171 |
| Security tooling | No, but it protects the rest | Documented in the service provider register |

*How each zone is treated. The full Level 2 set applies to the enclave.*

## Level 1 on the commercial side

Level 1 is the 15 basic safeguarding requirements in FAR 52.204-21. In practice that means unique accounts with MFA, old sign-in protocols blocked, no permanent local admin rights, control over remote-access tools, and central malware protection and patching. A lot of it gets done along the way in work the business needs anyway, such as a [mail migration](/work/mail-migration/) or getting [laptops under management](/work/endpoint-baseline/).

## The security plan and evidence

I write the plan against NIST SP 800-171 Rev 2, which is the revision CMMC Level 2 refers to. I also record the Rev 3 organization-defined parameters now, because that will make a later move easier.

For each requirement I can go from the plan to the policy, to the setting that implements it and to a file an assessor can open. Two registers often get left until late, so I start them early:

- a service provider register, with a responsibility matrix for each service in or near scope
- a cryptography sheet, with the validation certificate number for every module the plan relies on

## ISO/IEC 27001:2022

The same evidence feeds the ISO/IEC 27001 management system. Where I can, one implementation covers the CMMC practice, the 800-171 requirement and the Annex A control. Internal audit follows ISO 19011, with a written authorization record for the auditor.

## Common failures

In my experience, assessments look harder at traceability than at tools. The usual problems are a plan that doesn't match the policy, a policy that doesn't match the system, a missing provider register, admin separation that was only tested one way and encryption claims with no certificate number.
