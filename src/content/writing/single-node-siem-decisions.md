---
title: "Building a SIEM on one server: decisions that are hard to change later"
description: "Fix the server's address before anything else, because every agent enrolls against it. The other choices I'd make early are disks, encryption and retention."
date: 2026-10-12
updated: 2026-12-22
order: 3
topics:
  - SIEM
  - Logging
  - Architecture
---

This is the short version of a build manual I wrote for a single-server log platform. I left out the commands because they change with every release.

<figure>
  <img src="/diagrams/siem.svg" alt="Endpoints send events to a collector, the collector sends alerts to an index, and analysts read a dashboard" loading="lazy" />
  <figcaption>Endpoints connect only to the collector. The index and dashboard are reachable from the admin network or the server itself.</figcaption>
</figure>

## One server or several

For a small fleet I'd use a single server. A cluster roughly doubles the maintenance for a small team, and backups plus a rebuild you have tested will cover most of the failures it protects against.

## Memory matters most

The index wants memory all the time: about half for its own heap and the rest for the file cache. If you have two servers, it's tempting to give the bigger one to the forensic tools. I'd do the opposite. Forensic work comes in bursts and logging runs all day, so logging goes on the host with more memory.

## Separate the disks

One runaway writer should not be able to fill the whole server.

| Volume: | Why it is separate: |
|---|---|
| Operating system | Stays small and should never fill |
| System and audit logs | Keep writing when an application volume fills |
| Collector state | Queues and archives grow under load |
| Index data | Grows with retention |

Leave some space unallocated. Growing a volume later is quick, but shrinking one is painful.

## Encryption at rest

Full-disk encryption protects data if a disk leaves the building. It also means an unattended reboot waits for a passphrase unless the key is bound to the hardware. For a server in a locked rack I document the choice and the recovery steps either way, so an assessor can see it was deliberate.

## Before the software goes on

Fix the address first. Every agent enrolls against it, and moving the server later means touching every agent. Then time sync, since every correlation depends on clocks agreeing. Then key-only remote access, and a firewall that denies by default.

## Roll out in the right order

1. Create the agent group on the server, so new agents land in it.
2. Deploy the endpoint telemetry tool with a community baseline configuration.
3. Deploy the agent through your remote management tool.
4. Turn on script logging. It is often off by default, and without it the script channel is nearly empty.

## The first rules

Start with rules that will be useful in your business. Unapproved remote-access tools and encoded script commands are good first choices. A hit usually needs action, even if it only means asking someone why they installed the tool.

Watch for false matches. A pattern written to catch an encoded command can also match a harmless option that starts with the same letter. Test each rule against a real event before you trust it.

## Retention and backup

My reading of NIST SP 800-171 3.3.1 is that the organization chooses its own retention period. Write the number into the security plan and size the disk for it.

Back up the configuration and the agent keys. If the keys are lost, every agent has to enroll again.
