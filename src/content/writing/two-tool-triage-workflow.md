---
title: "Triage on a compromised Windows machine without a disk image"
description: "There's one responder, no spare disks and a user who needs the laptop back. A workflow with two tools and five steps."
date: 2026-10-12
updated: 2026-12-22
order: 4
topics:
  - Forensics
  - Incident response
  - Triage
---

Most incidents at a small business never get a full disk image. There is usually one responder, no spare disks and a user who needs the laptop back, so a triage collection is the practical option. I built and practiced this workflow on a lab machine with planted artifacts. It uses no client data.

## What each tool does

A **collector** gathers the artifacts that matter in minutes and parses them. It tells you what happened and when. A **scanner** checks files against known-bad signatures. It tells you whether anything on the disk is recognized.

Used together, the scanner points at a file and the timeline shows when it arrived, whether it ran and how it stays on the machine.

## Read the license first

Several good forensic tools are free inside your own company and not free for paid work on someone else's network. Check before the engagement starts.

<figure>
  <img src="/diagrams/triage.svg" alt="Five steps in order: collect, preserve, parse, scan, correlate" loading="lazy" />
  <figcaption>The order of the work. I don't call anything a finding before step five.</figcaption>
</figure>

## 1. Collect

Run from external media or a network share, never from the suspect disk, and write to the same external place. Record the start time, the machine and who ran it.

## 2. Preserve

Hash the container before anything else touches it. From here on, work only on copies. The hashed container is the evidence, and everything else is a working copy.

## 3. Parse

Turn the artifacts into tables you can sort by time.

## 4. Scan

This step is easy to get wrong. A triage collection holds artifacts and leaves out most of the programs on the disk. If you scan only the collection, you will miss a payload sitting in a user's profile, because the collector never picked it up.

So the scanner runs against something that holds the files: a full image mounted read-only in the lab, or the live machine once collection is complete.

## 5. Correlate

I treat a scanner hit as a lead until the artifacts back it up.

| Question: | Where to look: |
|---|---|
| Did it run? | Prefetch, application compatibility records |
| When did it arrive? | File system timestamps |
| Does it persist? | Run keys, services, scheduled tasks |
| Who ran it? | Process creation events, user activity records |

*Where I look to confirm or rule out a hit.*

Two cautions. Prefetch is off by default on servers, so its absence there proves nothing. And one set of file system timestamps is easy to forge, so compare it with the set that is harder to touch.

## Practice with planted artifacts

Plant artifacts you know about: a startup entry, a scheduled task, a new service, a harmless test file and an encoded command. Then run the workflow and check that it finds every one. If something is missed, fix that step and run it again.
