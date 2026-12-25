---
title: "Why a migration tool says your mailbox is twice the size"
description: "The old service gave one number and the migration tool gave nearly double. Both were right. Where the extra comes from and what it does to your plan."
date: 2026-10-12
updated: 2026-12-22
order: 1
topics:
  - Migration
  - Email
  - Capacity planning
---

During a move between two cloud mail services, the migration tool showed some shared mailboxes at close to twice the size the old service reported. Both numbers were correct. The old service was showing what it stored, and the tool was estimating what it would write.

## What the field measures

The size shown in the tool was its estimate of what it would write to the destination. On personal mailboxes that was close to the source size. On shared team mailboxes it was much higher.

## Where the extra comes from

One mail service files messages with labels. The other uses folders. A message can carry several labels and be stored once. When labels become folders, it is copied into each one.

<figure>
  <img src="/diagrams/labels.svg" alt="One message with three labels becomes three copies as folders, or one copy with three categories" loading="lazy" />
  <figcaption>One message with three labels takes three times the space once the labels become folders.</figcaption>
</figure>

## Measuring it

Divide the tool's forecast by the size the source reports for the same mailbox. This is the pattern I saw, rounded:

| Mailbox: | Multiplier: |
|---|---|
| Personal mailbox | about 1.0 |
| Shared inbox with one main user | about 1.0 |
| Team inbox labeled by several people | 1.6 to 1.9 |

*The extra size showed up in shared mailboxes where several people label the same messages.*

## Why it matters

**Limits.** A mailbox that fits comfortably at the source can stop fitting once the multiplier is applied. Archives that grow automatically often grow at a capped daily rate, so inside a migration window I treat the archive as a fixed size.

**Pass time.** Plan the time from the forecast, since that is the volume that gets written. Providers can relax throttling so that passes stop aborting, but the write rate per mailbox stays capped. In my runs that was about 1.8 GB an hour. A mailbox forecast at 90 GB needs about 50 hours of writing before any retries.

**Licensing.** If the forecast pushes a shared mailbox past its free limit, you may need to pay for a license. It's better to find that out before cutover week.

## Options

| Option: | What happens: | Trade-off: |
|---|---|---|
| Labels become folders | Each label holds its own copy | Familiar view, inflated size |
| Labels become categories | One copy, tagged | Correct size, flatter mailbox |
| Split the large mailboxes | Current mail and archive move separately | Keeps them from blocking others, more admin |
| Leave the overflow behind | Old mail stays where it is | Cheapest now, fails if the goal is a full exit |

For shared inboxes where labels are personal workflow markers, categories keep the information without the copies. Ask the people who use the mailbox first, because they will notice that the folders are gone.

## Checklist

- Pull the size of each mailbox from the source admin console before the first pass.
- Run an early pass on the largest ones and compare.
- If the multiplier is above about 1.2, decide how to handle that mailbox before you schedule it.
- Plan large mailboxes around the write rate. Throttling relief doesn't change it.
