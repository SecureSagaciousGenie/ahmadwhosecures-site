---
title: "Which AI security standard do you need?"
description: "Five documents get mentioned together and do different jobs. What you need depends on who is asking, and some customers can be answered without a certificate."
date: 2026-12-22
order: 1
topics:
  - AI security
  - Compliance
  - Governance
---

These documents get mentioned together, but they do different jobs. This is how I separate them.

| Document: | What it is: | What you get from it: |
|---|---|---|
| ISO/IEC 42001:2023 | A management system standard for AI | A certificate, if an accredited body audits you |
| NIST AI RMF 1.0 | A voluntary risk framework | A method: govern, map, measure, manage |
| NIST AI 600-1 | A companion to it for generative AI | A list of risks and suggested actions |
| OWASP Top 10 for LLM applications | A list from the security community | Something to test against |
| EU AI Act | Law | Legal duties, if you are in scope |

*ISO/IEC 42001 is the one you can be certified against. The EU AI Act is the only law in the list.*

## If a customer is asking

Ask what they are after. Some customers want proof that you manage AI properly, which is what ISO/IEC 42001 is for. Others mainly want to know where their data goes. You can answer that without a certificate, so I'd answer it first.

If you already run ISO/IEC 27001, a lot of 42001 will look familiar. Policy, roles, risk assessment, internal audit and management review work in much the same way. The new part is the AI impact assessment, which looks at what the system could do to the people it affects.

## If you are building something

I'd start with the OWASP list, and with these three entries:

- **Prompt injection.** Text that the model reads can change what it does. Treat documents and emails as hostile input.
- **Sensitive information disclosure.** The model can repeat anything it was given, so decide carefully what to give it.
- **Excessive agency.** The model has more permissions than the job needs. Cutting them back also limits the damage from prompt injection.

The [sample access model](/samples/identity/) shows how I'd handle the third one.

## If you sell into the EU

Check the date on whatever guidance you are reading, because a lot of it is out of date. In July 2026, Regulation (EU) 2026/1744 moved the main duties for stand-alone high-risk systems from August 2026 to 2 December 2027. For AI inside regulated products they moved to 2 August 2028. As I read it, the bans were not postponed, and transparency duties have applied since August 2026.

A lawyer should tell you whether you are in scope. In the meantime you can list every AI system you use and what it decides, because each of these documents starts from that list.

## Where I would begin

1. List the AI systems, including the ones inside products you already own.
2. Give each one an owner, and write one sentence on what it is for.
3. Write down what data it sees and what it is able to do.
4. Remove the access it doesn't need.
5. Pick a standard if a customer or regulator needs you to have one.

This is my reading of the published documents. It isn't legal advice.
