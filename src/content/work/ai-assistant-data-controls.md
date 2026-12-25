---
title: Your AI assistant can read the salary sheet
claim: What I check before staff get an AI assistant that can search company files, and what I block once they have it.
evidence: The file sharing clean-up, data rules on prompts, approved tools, who may build agents and what to keep for an auditor.
kind: AI security
art: parrot
artAlt: Linocut of a wind-up parrot with a red key in its back, sitting on a locked chest
built:
  - Prompt rules
  - Sharing review
  - Approved tool list
frameworks:
  - Data loss prevention
  - AI usage policy
  - ISO/IEC 42001
  - OWASP Top 10 for LLM applications
order: 1
related:
  - ai-security-standards-sorted
---

An office AI assistant can search anything its user can open, and most people can open more than they realize: old project folders, draft contracts, a salary sheet somebody shared with the whole company by mistake. You'd rarely find those by browsing, but the assistant will bring them up if the question is close enough.

The other risk is what people type in. Staff paste customer records and contracts into whatever chatbot they have open.

## Fix the sharing first

I start with the files shared across the company and ask each owner whether that was intended. The most sensitive locations come out of the assistant's search altogether. Whatever is left and still matters gets a label, because the data rules need a label to act on. Licenses come last, starting with a small group.

I'd avoid doing it the other way round. If people get licenses first, the assistant starts answering from files that were never meant to be shared.

## Rules on prompts and tools

| Control: | What it covers: | Starts as: |
|---|---|---|
| Sensitive data rules on prompts | Card, bank and ID numbers typed into a chat | Warning, with a log entry |
| Labeled files kept out of answers | Confidential documents quoted in a summary | Block |
| Unapproved AI sites and apps | Data going to a tool we haven't reviewed | Block, with the reason shown |
| Uploads to personal cloud storage | The usual workaround | Block |

*What each control covers and how strict it is on the first day.*

I start the prompt rule as a warning so I can see how often it fires, and how many of those are false alarms, before it blocks anyone.

## Building agents

By default staff can't build them. An agent carries permissions, costs money on every run and carries on after the person who made it has left. One team builds them instead. Each agent has a named owner and its access is written down. The [sample access model](/samples/identity/) shows what one agent is allowed to do.

## What to keep for an auditor

- the approved tool list, with dates and reasons
- an export of the prompt rules, with a month of matches
- the sharing review, including what the owners answered
- the list of license holders and why each one has it

On my reading, those four files help with ISO/IEC 27001, SOC 2 and ISO/IEC 42001. The [audit crosswalk](/frameworks/) has the references.

## What the rules miss

Prompt rules match patterns. They will catch a card number, but they won't catch somebody describing a deal in their own words. Training and policy have to cover that, and I put the gap in writing so that management knows it's there.
