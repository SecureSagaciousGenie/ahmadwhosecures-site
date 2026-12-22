---
title: Win11-Security-Optimizer
claim: Wrote and maintain an open-source Windows 11 hardening and triage tool in which every change is backed up and reversible.
evidence: A desktop tool with a security audit, tiered fixes, app clean-up and a plain-English compromise check. Restore point, saved before-state, rollback script and a read-back after every change.
kind: Open source
art: tool
artAlt: Linocut of a hand turning back the hands of a clock along a red arrow
status: Shipped
statusNote: Public on GitHub under the MIT licence. Under active development.
frameworks:
  - Hardening
  - Rollback
  - Compromise triage
  - MIT licence
order: 11
related:
  - building-a-reversible-windows-hardening-tool
---

## Why it exists

Most Windows hardening scripts are written for administrators who can read them. Most people who own a Windows 11 PC cannot, and the scripts they find online change dozens of settings at once with no record of what was there before. I wanted a tool a non-expert could run safely, and that I would be comfortable giving to family.

## What it does

A single window with six tabs: a dashboard with a full scan, a security audit with tiered fixes, debloat, a compromise check written for non-experts, startup management and a restore and log view. It runs from `Start.bat` on the PowerShell 5.1 that ships with Windows. There is nothing to install and no unsigned binary for the operating system to quarantine.

## The design rules

Scans are read-only. Nothing changes without a tick and a confirmation. Before the first change the tool creates a System Restore point. Every change writes its before-state to a JSON backup, appends an undo step to a rollback script and is re-read afterwards to confirm it applied.

The rollback script runs elevated, so where it lives matters. When the tool runs as administrator it writes backups and the rollback script to a folder under `%ProgramData%` that only Administrators and SYSTEM can write to. A rollback script in a user-writable folder would be a privilege escalation path waiting for a non-admin process to edit it.

Third-party forensic tools are opt-in and never bundled. Each one downloads from its official source only after a consent screen, and only if it matches a pinned SHA-256 or carries a valid publisher signature. If neither can be checked, the download is refused.

## Where it stands

Public on [GitHub](https://github.com/SecureSagaciousGenie/Win11-Security-Optimizer) under the MIT licence and under active development. The [design write-up](/writing/building-a-reversible-windows-hardening-tool/) goes deeper on the trade-offs.
