---
title: Building a reversible Windows hardening tool
description: "Most hardening scripts change dozens of settings and keep no record of what was there before. How I built a tool that can put its changes back."
date: 2026-10-12
updated: 2026-12-31
order: 5
topics:
  - Hardening
  - Windows
  - Open source
---

Most hardening scripts are written for administrators who can read them. They change dozens of settings in one run, keep no record of what was there before and run elevated. When something breaks, nobody can tell which change caused it, so the usual fix is to undo all of it. [Win11-Security-Optimizer](https://github.com/SecureSagaciousGenie/Win11-Security-Optimizer) is my attempt at the opposite: a tool a non-expert can run safely, where every change can be traced and reversed.

## Read-only by default

Every scan only reads. Nothing changes until the user ticks an item and confirms a dialog. Scanning and the compromise check work without admin rights. `Start.bat` asks for elevation when it starts, because most people go on to apply fixes. Someone who only wants to know whether their PC is in a good state can start the tool from a normal PowerShell window instead and never hand it admin rights:

```text
powershell -NoProfile -ExecutionPolicy Bypass -STA -File .\src\Optimizer.ps1
```

## Record before you change

System Restore is the obvious safety net, and the tool creates a restore point before the first change in a session. I didn't want to rely on it alone. System Restore can be switched off, and by default Windows will not create more than one restore point a day through `Checkpoint-Computer`.

So the tool keeps its own record as well. Before each change it saves the previous value and writes an undo step to a timestamped rollback script. If a fix fails halfway, the steps it wrote run at once. After each change the tool reads the setting back to confirm the change took effect, because if a fix fails silently, the dashboard shows the machine as protected when it isn't.

## Protect the undo path

The rollback script is meant to run elevated, so where it is stored matters. If a standard user, or malware running as one, can edit the rollback script, the next administrator who runs it executes their code.

`%ProgramData%` looks like the right place, but it is not admin-only by default. Standard users can create files and folders there, and they own what they create. The tool's folder needs its own ACL with inheritance removed: Administrators and SYSTEM can write, and Users can read. One way to express that ACL with `icacls` uses the well-known SIDs, so it works whatever language Windows is installed in:

```text
icacls "%ProgramData%\Win11SecurityOptimizer" /inheritance:r /grant:r "*S-1-5-32-544:(OI)(CI)F" "*S-1-5-18:(OI)(CI)F" "*S-1-5-32-545:(OI)(CI)RX"
```

Session logs used to stay under the user's `%LOCALAPPDATA%`, because they are only read. That was a mistake. A program running as the same user could decide where an elevated run writes. Since version 1.3.0 an elevated run keeps its logs in the protected folder too, and nothing in the user's environment decides where its files go.

## Risk tiers

Every fix carries a risk tier, so the user sees the impact before applying it.

| Tier: | Examples: | Behavior: |
|---|---|---|
| Safe | Firewall, built-in antivirus, download reputation checks, guest account | Applied by Apply Recommended Fixes |
| Elevated | Old file-sharing and name-resolution protocols, attack surface rules | Applied by Apply Recommended Fixes, listed separately in the confirmation |
| High-risk | Kernel memory protection, disabling remote desktop | Hidden unless the user opts in |
| Audit-only | Secure Boot, TPM, disk encryption | Reported, never changed by the tool |

*What each tier contains and how the tool treats it. Firmware-level settings are only reported.*

The confirmation for Apply Recommended Fixes groups every pending change by tier. The Elevated items are listed on their own, so they don't get lost among the low-risk ones.

## Why no third-party tools are bundled

The tool starts from `Start.bat` on the PowerShell 5.1 that ships with Windows. An unsigned `.exe` downloaded from the internet gets flagged and often quarantined. A batch file that launches readable PowerShell does not, and the user can read every line.

Some forensic tools are proprietary and cannot be redistributed. Others carry a copyleft license. Bundling those would not relicense my own MIT code, but it would attach obligations to every release, and the bundled copies would go stale. So Deep Scan is native code, and the external tools are an opt-in feature:

1. A consent screen shows the tool, its author, its license, the official source and the download size.
2. On acceptance, the tool downloads the architecture-matched build from the project's official release.
3. The archive is checked against a trusted SHA-256: a pinned, reviewed hash for known versions, or the published digest for a newer release. If no trusted hash is available, the download is refused.
4. The binary is extracted to an admin-locked folder, smoke-tested and run read-only against the event logs.

## Plain English for non-experts

The Investigate tab is written for people who do not know what a Run key is. Each finding says what was found, why it matters and what to do. Deep Scan tags each result `[ALERT]` for high-confidence matches or `[REVIEW]` for patterns that legitimate software also produces. The advice is always to investigate before deleting anything.

## Testing without clicking

A headless self-test builds and renders the window, runs every read-only engine, prints `SELFTEST_OK` and closes. It catches a broken engine or a GUI that fails to render without anyone clicking through six tabs.

```text
powershell -NoProfile -ExecutionPolicy Bypass -STA -File .\src\Optimizer.ps1 -SelfTest
```

Contributions are welcome on [GitHub](https://github.com/SecureSagaciousGenie/Win11-Security-Optimizer), particularly debloat catalog entries, extra forensic checks and further hardening items. Contributions follow the same rules as the tool: read-only by default, every change backed up and reversible, and explanations in plain English.
