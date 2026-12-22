---
title: "One server, one SIEM: the decisions that matter"
description: "A build guide for a single-node log platform covering a small fleet, reduced to the choices that are hard to change later."
date: 2026-10-12
updated: 2026-12-22
order: 3
topics:
  - SIEM
  - Logging
  - Architecture
---

This is the short version of a build manual I wrote for a single-server log platform. It leaves out the commands, which change with every release, and keeps the decisions, which do not.

<figure>
  <img src="/diagrams/siem.svg" alt="Endpoints send events to a collector, the collector sends alerts to an index, and analysts read a dashboard" loading="lazy" />
  <figcaption>Only the collector faces the endpoints. Everything else faces the admin network or itself.</figcaption>
</figure>

## One server or several

For a small fleet a single server is the right call. A cluster doubles the maintenance for a small team, and the failure it protects against is better handled with backups and a rebuild you have tested.

## Size for memory, not processors

The index wants memory all the time: about half for its own heap and the rest for the file cache. If you have two servers, it is tempting to give the bigger one to the forensic tools. That is the wrong way round. Forensic work is bursty. Logging is constant, so it goes on the host with more memory.

## Separate the disks

One runaway writer should not be able to fill the whole server.

| Volume: | Why it is separate: |
|---|---|
| Operating system | Stays small and should never fill |
| System and audit logs | Keep writing when an application volume fills |
| Collector state | Queues and archives grow under load |
| Index data | Grows with retention |

Leave free space unallocated. Growing a volume is quick. Shrinking one is not.

## Encryption at rest is a trade-off

Full-disk encryption protects data if a disk leaves the building. It also means an unattended reboot waits for a passphrase unless the key is bound to the hardware. For a server in a locked rack I document the choice and the recovery path either way, so an assessor can see it was a decision.

## Before the software goes on

Fix the address first. Every agent enrolls against it, and moving the server later means touching every agent. Then time sync, since every correlation depends on clocks agreeing. Then key-only remote access, and a firewall that denies by default.

## Roll out in the right order

1. Create the agent group on the server, so new agents land in it.
2. Deploy the endpoint telemetry tool with a community baseline configuration.
3. Deploy the agent through your remote management tool.
4. Turn on script logging. It is often off by default, and without it the script channel is nearly empty.

## The first rules

Start with rules that say something about your business. Unapproved remote-access tools and encoded script commands are good first choices, because a hit is either an incident or a conversation.

Watch for the near miss. A pattern written to catch an encoded command can also match a harmless option that starts with the same letter. Test each rule against a real event before you trust it.

## Retention and backup

The retention period is a business decision under NIST SP 800-171 3.3.1. Write the number into the security plan and size the disk for it.

Back up the configuration and the agent keys. Lose the keys and every agent has to enroll again.
