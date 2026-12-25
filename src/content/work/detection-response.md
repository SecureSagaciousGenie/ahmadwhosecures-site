---
title: SIEM and forensics that one engineer can run
claim: A log platform and forensic toolkit for a small business, built from open-source tools on hardware it already owns.
evidence: How the load is split between hosts, what to log, the first detection rules and the build manual.
kind: Detection and response
art: detection
artAlt: Linocut of an owl on a branch holding a magnifying glass with a red lens
built:
  - Log platform
  - Detection rules
  - Build manual
frameworks:
  - SIEM
  - Digital forensics
  - MITRE ATT&CK
  - NIST SP 800-171 families 3.3 and 3.6
order: 9
related:
  - single-node-siem-decisions
  - two-tool-triage-workflow
---

NIST SP 800-171 has an audit family (3.3) and an incident response family (3.6). Between them you need a log source, someone reviewing it and a way to take an incident from the first alert to a closed case. A small business with no central logging has to build all of that, and usually can't pay for a SOC.

## Splitting the load

Open-source tools on owned hardware fit the budget. What takes more thought is which part runs where.

A log index uses a lot of memory all the time. Forensic tools are heavy during an investigation and close to idle otherwise. So the log platform goes on the server with more memory, the case tools go on the other one, and a dedicated laptop is used for hands-on triage.

| Host: | Role: | Load: |
|---|---|---|
| More memory | Log collection, index and dashboard | Constant |
| Second host | Case management and analysis | Comes in bursts |
| Triage laptop | Collection, scanning and parsing | Hands-on, works offline |

*Where each part runs and how busy it is.*

## What gets logged and detected

- Process, security, system, script and antivirus logs come from every endpoint.
- Script logging is switched on. It's often off by default.
- Custom rules cover unapproved remote-access tools, unlicensed software, credential dumping, encoded commands, new services and name-resolution tampering. Each rule is mapped to MITRE ATT&CK.
- File integrity monitoring watches critical paths and startup locations.

## The build manual

I wrote the manual before the build. It covers installation, hardening, agent rollout, rules, retention, backups, daily checks and troubleshooting. The main decisions are in [this article](/writing/single-node-siem-decisions/), and the forensic side, practiced on lab data, is in the [triage write-up](/writing/two-tool-triage-workflow/).

If a managed service makes more sense later, the rules, the retention decision and the response process can move to it.
