---
title: Agents in the SOC, people on the decisions
claim: How I design a small security operations function where AI agents do the repetitive work and a named person still owns every action that matters.
evidence: A task list split by blast radius, read-only agents by default, approval gates in front of anything that changes a system, and a log that records what the agent saw, suggested and did.
kind: Security operations
art: agentic
artAlt: Linocut of a human hand and a robot hand holding the same red lever
frameworks:
  - Alert triage
  - Agent permissions
  - Approval gates
  - Audit logging
order: 3
fresh: true
related:
  - single-node-siem-decisions
---

## The problem

A small team cannot watch a queue all day. Most alerts need the same first ten minutes: who is this account, what is this device, has this happened before, does anything else line up. That work is repetitive, and it is where tired people miss things.

Handing the whole job to an AI product is the wrong fix. An agent that can disable accounts or isolate machines is a privileged identity. If someone can influence what it reads, they can influence what it does.

## Split the work by what happens when it is wrong

I start with a list of SOC tasks and one question for each: if the agent gets this wrong, who notices and how fast can it be undone?

| Task: | Cost of a mistake: | Who acts: |
|---|---|---|
| Enrich an alert with user, device and history | Low, a person reads the result | Agent |
| Group related alerts and draft a summary | Low | Agent |
| Suggest a severity and a next step | Medium, it can anchor the analyst | Agent suggests, person decides |
| Isolate a device or revoke sessions | High, it stops someone working | Person approves each time |
| Change a policy or close an incident | High, and quiet | Person only |

*The line between agent and person follows the cost of a mistake, not how clever the model is.*

## Treat every agent as an identity

- Each agent has its own identity, so its activity never hides inside a shared service account.
- It gets read access to the sources it needs and nothing else. Write actions go through a separate, gated path.
- One team configures agents. Developers can write the logic, but permissions and connections stay with security.
- Usage is capped, because an agent in a loop is a cost problem as well as a security one.

The [sample identity model](/samples/identity/) shows this for one agent across three environments.

## Assume the input is hostile

An alert contains text an attacker wrote: file names, email subjects, command lines. An agent reads all of it. I treat that text as evidence to describe and never as instructions to follow. The practical control is the permission model. An agent that cannot act on its own has little to give an attacker who manages to steer it.

## What I would measure

Time to first useful context, how often an analyst overturns the suggested severity, and how many actions were approved without the evidence being opened. The last one matters most. An approval nobody reads is an automated action with a person's name on it.
