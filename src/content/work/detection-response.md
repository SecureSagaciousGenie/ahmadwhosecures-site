---
title: Detection and forensics one person can run
claim: Designing a log platform and forensic toolkit that a single engineer can operate, on hardware the business already owns.
evidence: Endpoint telemetry and core event logs in one place, custom rules mapped to MITRE ATT&CK, case management, and a rehearsed triage kit. Written down in a build manual before it is built.
kind: Detection and response
art: detection
artAlt: Linocut of an owl on a branch holding a magnifying glass with a red lens
frameworks:
  - SIEM
  - Digital forensics
  - MITRE ATT&CK
  - NIST SP 800-171 families 3.3 and 3.6
order: 7
related:
  - single-node-siem-decisions
  - two-tool-triage-workflow
---

## The problem

The audit family (3.3) and the incident response family (3.6) of NIST SP 800-171 both need a log source, a review process and a way to take an incident from first alert to closed case. A small business that starts with no central logging needs all three without a SOC budget.

## Design

The budget answer is open-source tooling on owned hardware. The design question is how to split it.

A log index wants a large share of memory all the time. Forensic tools are bursty: heavy during an investigation and close to idle otherwise. So the log platform goes on the host with more memory, the case tools go on another, and a dedicated laptop is the hands-on triage workstation.

| Host: | Role: | Load: |
|---|---|---|
| More memory | Log collection, index and dashboard | Constant |
| Second host | Case management and analysis | Bursty |
| Triage laptop | Collection, scanning and parsing | Hands-on, works offline |

*The split follows the shape of the load, not the number of tools.*

## Detection content

- Process, security, system, script and antivirus logs from every endpoint.
- Script logging switched on, because it is often off by default.
- Custom rules for unapproved remote-access tools, unlicensed software, credential dumping, encoded commands, new services and name-resolution tampering, each mapped to MITRE ATT&CK.
- File integrity monitoring on critical paths and startup locations.

## Build discipline

The manual covers installation, hardening, agent rollout, rules, retention, backups, daily checks and troubleshooting. The [decisions behind it are here](/writing/single-node-siem-decisions/), and the forensic side, practised on lab data, is in the [triage write-up](/writing/two-tool-triage-workflow/).

When a managed service later makes more sense than a server in a rack, the rules, the retention decision and the response process move with you. The tool was always the replaceable part.
