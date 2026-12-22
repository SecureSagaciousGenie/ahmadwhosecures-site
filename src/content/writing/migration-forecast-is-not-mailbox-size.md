---
title: "The migration forecast is not your mailbox size"
description: "Why a migration tool can forecast nearly twice the data your old mail system reports, how to measure the multiplier and what it changes."
date: 2026-10-12
updated: 2026-12-22
order: 1
topics:
  - Migration
  - Email
  - Capacity planning
---

During a move between two cloud mail services, the migration tool showed some shared mailboxes at close to twice the size the old service reported. The numbers were not wrong. They answered a different question from the one I was asking.

## What the field measures

The size in the tool tracked what it expected to write to the destination, not what sat in the source. For a personal mailbox the two were close. For a shared team mailbox they were not.

## Where the extra comes from

One mail service files messages with labels. The other uses folders. A message can carry several labels and be stored once. When labels become folders, it is copied into each one.

<figure>
  <img src="/diagrams/labels.svg" alt="One message with three labels becomes three copies as folders, or one copy with three categories" loading="lazy" />
  <figcaption>The same message costs three times the space when labels become folders. That is the whole source of the multiplier.</figcaption>
</figure>

## Measuring it

Divide the tool's forecast by the size the source reports for the same mailbox. This is the pattern I saw, rounded:

| Mailbox: | Multiplier: |
|---|---|
| Personal mailbox | about 1.0 |
| Shared inbox with one main user | about 1.0 |
| Team inbox labelled by several people | 1.6 to 1.9 |

*Shared mailboxes where several people label the same messages carry the multiplier.*

## Why it matters

**Limits.** A mailbox that fits comfortably at the source can stop fitting once the multiplier is applied. Archives that grow automatically often grow at a capped daily rate, so inside a migration window I treat the archive as a fixed size.

**Pass time.** The volume to write is the forecast, not the source. Providers can relax throttling so that passes stop aborting, but the write rate per mailbox stays capped. In my runs that was about 1.8 GB an hour. A mailbox forecast at 90 GB needs about 50 hours of writing before any retries.

**Licensing.** If the forecast pushes a shared mailbox past its free limit, the answer may be a paid one. That is a decision better made before cutover week.

## Options

| Option: | What happens: | Trade-off: |
|---|---|---|
| Labels become folders | Each label holds its own copy | Familiar view, inflated size |
| Labels become categories | One copy, tagged | Correct size, flatter mailbox |
| Split the large mailboxes | Current mail and archive move separately | Keeps them from blocking others, more admin |
| Leave the overflow behind | Old mail stays where it is | Cheapest now, fails if the goal is a full exit |

For shared inboxes where labels are personal workflow markers, categories keep the information without the copies. Ask the people who use the mailbox first. A flat mailbox is a visible change for them.

## Checklist

- Pull the size of each mailbox from the source admin console before the first pass.
- Run an early pass on the largest ones and compare.
- Treat any multiplier above about 1.2 as a decision, not a number.
- Plan large mailboxes around the write rate, not around the throttling relief.
