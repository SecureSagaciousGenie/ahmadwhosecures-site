---
title: What I let an AI agent do in the SOC
claim: Which alert work goes to an AI agent, which decisions stay with an analyst and what the agent is allowed to touch.
evidence: How the tasks are split, agent permissions, approval steps, text written by attackers and what to measure.
kind: Security operations
art: agentic
artAlt: Linocut of a human hand and a robot hand holding the same red lever
built:
  - Agent permissions
  - Approval steps
  - Task split
frameworks:
  - Alert triage
  - Agent permissions
  - Approval gates
  - Audit logging
order: 3
related:
  - decoys-for-ai-pentest-agents
  - single-node-siem-decisions
---

On a small team, the first ten minutes of most alerts look the same. Whose account is it, what is the device, has this happened before and does anything else line up with it? It's slow, repetitive work and easy to do badly at the end of a shift, so it suits an agent.

I don't let the agent act on its own, though. An agent that can disable accounts or isolate machines is a privileged account. Anyone who can influence what it reads can influence what it does.

## Splitting the work

For each task I ask how bad it would be if the agent got it wrong, and how quickly we would notice.

| Task: | If the agent is wrong: | Who does it: |
|---|---|---|
| Add user, device and history to an alert | Small. A person reads it anyway | Agent |
| Group related alerts and write a summary | Small | Agent |
| Suggest a severity and a next step | Medium. It can bias the analyst | Agent suggests, analyst decides |
| Isolate a device or end sessions | Large. Somebody can't work | Analyst approves each one |
| Change a policy or close an incident | Large, and easy to miss | Analyst only |

*SOC tasks in order of what a mistake would cost.*

## Permissions

Each agent has its own identity, so its activity shows up separately in the logs. It can read the sources it needs. Anything that changes a system goes through a separate path with an approval step.

Developers can write the logic, but security holds the agent's configuration and connections. I also cap usage, because an agent stuck in a loop can run up a large bill.

The [sample access model](/samples/identity/) shows this for one agent across three environments.

## Alerts contain text written by attackers

File names, email subjects and command lines all end up in an alert, and the agent reads them. Some of that text may be written to steer it. Filtering helps a little, but I put more weight on the permissions. If the agent can't act by itself, steering it doesn't get an attacker very far.

## What I'd measure

I'd track how long it takes to get useful context on an alert and how often an analyst changes the suggested severity. I'd also count how many actions are approved without the evidence being opened, since that shows when people have started clicking through.
