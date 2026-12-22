---
title: "AI security standards, sorted"
description: "Which AI standard gives you a certificate, which gives you a method, which gives you a test list and which is the law."
date: 2026-12-22
order: 0
topics:
  - AI security
  - Compliance
  - Governance
---

People ask which AI standard they need. The names sound alike and do four different jobs.

| Document: | What it is: | What you walk away with: |
|---|---|---|
| ISO/IEC 42001:2023 | A management system standard for AI | A certificate, if an accredited body audits you |
| NIST AI RMF 1.0 | A voluntary risk framework | A method: govern, map, measure, manage |
| NIST AI 600-1 | A companion to it for generative AI | A list of risks and suggested actions |
| OWASP Top 10 for LLM applications | A security community list | Something to test against |
| EU AI Act | Law | Obligations, if you fall in scope |

*Only one of these gives you a certificate, and only one can fine you.*

## If a customer is asking

They usually want one of two things. Either proof that AI is governed, which is what ISO/IEC 42001 is for, or a straight answer about where their data goes. The second question comes first and needs no certificate.

If you already run ISO/IEC 27001, the structure of 42001 will look familiar. Policy, roles, risk assessment, internal audit and management review work the same way. What is new is the impact assessment, which asks what the system could do to people and not only to you.

## If you are building something

Start with the OWASP list. Three entries cause most of the arguments in design reviews:

- **Prompt injection.** Text the model reads can steer it. Treat documents and emails as hostile input.
- **Sensitive information disclosure.** The model repeats what it was given. Decide what it is given.
- **Excessive agency.** The model can do more than the job needs. Take the permission away and the first problem gets much smaller.

The [sample identity model](/samples/identity/) is my answer to the third one.

## If you sell into the EU

Check the date on whatever you are reading. In July 2026, Regulation (EU) 2026/1744 moved the main duties for stand-alone high-risk systems from August 2026 to 2 December 2027, and for AI inside regulated products to 2 August 2028. The bans were not pushed back, and transparency duties have applied since August 2026. A lot of guidance still shows the old dates.

Whether you are in scope is a question for a lawyer. Listing every AI system you use and what it decides is a job you can start today, and every document in the table asks for that list.

## Where I would begin

1. List the AI systems, including the ones inside products you already own.
2. Give each one an owner and one sentence on what it is for.
3. Write down what data it sees and what it is able to do.
4. Remove what it does not need.
5. Then choose a standard, if someone needs you to have one.

This is my reading of published documents, not legal advice.
