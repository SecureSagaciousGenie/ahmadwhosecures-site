---
title: An AI assistant that keeps its mouth shut
claim: How I let staff use an AI assistant at work without it reading files it should not, or carrying company data out through a prompt.
evidence: Permissions cleaned up before the assistant is switched on, sensitive data stopped at the prompt, a short approved list with everything else blocked, and agent building kept to one team.
kind: AI security
art: parrot
artAlt: Linocut of a wind-up parrot with a red key in its back, sitting on a locked chest
frameworks:
  - Data loss prevention
  - AI usage policy
  - ISO/IEC 42001
  - OWASP Top 10 for LLM applications
order: 1
fresh: true
related:
  - ai-security-standards-sorted
---

## The problem

An office AI assistant can usually read whatever the person using it can read. That sounds safe. It is not, because most people can open far more than they know. Old project folders, a salary sheet shared with everyone by mistake, a contract draft. Nobody finds those by browsing. An assistant finds them in one question.

The second problem runs the other way. People paste customer records, card numbers and contracts into whichever chatbot is open.

## Fix what it can see first

1. Find the files shared with the whole company and ask each owner whether they meant it.
2. Take the most sensitive locations out of the assistant's search altogether.
3. Label what matters, so a rule has something to act on.
4. Only then hand out licences, starting with a small group.

Buying the licences first is the common order. It turns every old sharing mistake into an answer.

## Then what goes into the prompt

| Control: | What it stops: | How it starts: |
|---|---|---|
| Sensitive data rules on prompts | Card, bank and identity numbers typed into a chat | Warn and log |
| Labelled files excluded from answers | Confidential documents quoted in a summary | Block |
| Unapproved AI sites and apps blocked | Data leaving through a tool nobody reviewed | Block, with a reason shown |
| Uploads to personal storage blocked | The workaround | Block |

*The first rule starts as a warning because people learn from it. The rest are not teaching moments.*

## Who may build agents

Nobody, by default. An agent holds permissions, costs money on every run and keeps going when its author leaves. One team builds them, each has an owner, and the [sample identity model](/samples/identity/) shows how one is boxed in.

## What an auditor can open

- the approved list, with the date and the reason for each decision
- the prompt rules, exported, with a month of what they caught
- the sharing review, with owners' answers
- the record of who holds a licence and why

The same four files answer questions from ISO/IEC 27001, SOC 2 and ISO/IEC 42001. The [crosswalk](/frameworks/) shows where each one lands.

## The limit

Prompt rules recognise patterns. They catch a card number. They do not catch a person describing a deal in their own words. That is what the policy and the training are for, and I say so in writing, so nobody thinks the tool covers it.
