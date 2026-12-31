---
title: A Windows tool I'd give to my family
claim: Win11-Security-Optimizer is an open-source Windows 11 hardening and triage tool that I wrote and maintain. Every setting it changes can be put back.
evidence: Why I built it, what it does, how changes are recorded and undone, and how external tools are checked.
kind: Open source
art: tool
artAlt: Linocut of a hand turning back the hands of a clock along a red arrow
status: Shipped
statusNote: Public on GitHub under the MIT license. Under active development.
built:
  - Rollback script
  - Over 500 automated tests
  - Compromise check
frameworks:
  - Hardening
  - Rollback
  - Compromise triage
  - MIT license
order: 11
related:
  - building-a-reversible-windows-hardening-tool
---

## Why I built it

Most Windows hardening scripts are written for administrators who can read them. Most people who own a Windows 11 PC can't, and the scripts they find online change dozens of settings at once without recording what was there before. I wanted a tool that a non-expert could run safely, and that I would be comfortable giving to family.

## What it does

It's a single window with six tabs: a dashboard with a full scan, a security audit with tiered fixes, debloat, a compromise check written for non-experts, startup management and a restore and log view. It runs from `Start.bat` on the PowerShell 5.1 that ships with Windows, so there is nothing to install.

## How changes are handled

Scans only read. Nothing changes until you select an item and confirm it. Before the first change the tool creates a System Restore point. For every setting it saves the old value and writes an undo step to a rollback script, then makes the change and reads the setting back to confirm it applied. If a fix fails halfway, what it changed is put back at once.

The rollback script runs elevated, so where it is stored matters. When the tool runs as administrator it writes backups and the rollback script to a folder under `%ProgramData%` that only Administrators and SYSTEM can write to. If a standard user could edit that script, they could use it to get admin rights.

Third-party forensic tools are optional and aren't bundled. Each one downloads from its official source after a consent screen, and only if it matches a pinned SHA-256 or carries a valid publisher signature. If neither can be checked, the tool refuses the download.

## Current state

It's public on [GitHub](https://github.com/SecureSagaciousGenie/Win11-Security-Optimizer) under the MIT license and still being developed. The [design notes](/writing/building-a-reversible-windows-hardening-tool/) go into more detail.
