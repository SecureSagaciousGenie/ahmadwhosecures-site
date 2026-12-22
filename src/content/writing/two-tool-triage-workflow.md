---
title: "Triage with two tools and no disk image"
description: "A repeatable triage workflow for a compromised Windows machine: collect, preserve, parse, scan, then correlate before calling anything a finding."
date: 2026-10-12
updated: 2026-12-22
order: 4
topics:
  - Forensics
  - Incident response
  - Triage
---

Most incidents at a small business never get a full disk image. There is one responder, no spare disks and a user who needs the laptop back. Triage collection fits that reality. I built and practised this workflow on a lab machine with planted artifacts. No client data is involved.

## Two tools, two questions

A **collector** gathers the artifacts that matter in minutes and parses them. It tells you what happened and when. A **scanner** checks files against known-bad signatures. It tells you whether anything on the disk is recognised.

Used together, the scanner points at a file, and the timeline shows whether that file ran, persisted, or arrived when the story says it did.

## Read the licence first

Several good forensic tools are free inside your own company and not free for paid work on someone else's network. Check before the engagement, not during it.

<figure>
  <img src="/diagrams/triage.svg" alt="Five steps in order: collect, preserve, parse, scan, correlate" loading="lazy" />
  <figcaption>Collection comes before scanning, and nothing is a finding until step five.</figcaption>
</figure>

## 1. Collect

Run from external media or a network share, never from the suspect disk, and write to the same external place. Record the start time, the machine and who ran it.

## 2. Preserve

Hash the container before anything else touches it. From here on, work only on copies. The hashed container is the evidence. Everything else is a working set.

## 3. Parse

Turn the artifacts into tables you can sort by time.

## 4. Scan

This is the step people get wrong. A triage collection holds artifacts, not every program on the disk. Scan the collection and you will miss a payload sitting in a user's profile, because the collector never picked it up.

So the scanner runs against something that holds the files: a full image mounted read-only in the lab, or the live machine once collection is complete.

## 5. Correlate

A scanner hit is a lead. It becomes a finding when the artifacts agree.

| Question: | Where to look: |
|---|---|
| Did it run? | Prefetch, application compatibility records |
| When did it arrive? | File system timestamps |
| Does it persist? | Run keys, services, scheduled tasks |
| Who ran it? | Process creation events, user activity records |

*Each question maps to an artifact, so a hit can be checked in minutes and not argued about.*

Two cautions. Prefetch is off by default on servers, so its absence there proves nothing. And one set of file system timestamps is easy to forge, so compare it with the set that is harder to touch.

## Practise against known plants

Plant artifacts you know about: a startup entry, a scheduled task, a new service, a harmless test file and an encoded command. Then run the workflow and check that every plant is found. A workflow that has not been tested this way has gaps you have not found yet.
