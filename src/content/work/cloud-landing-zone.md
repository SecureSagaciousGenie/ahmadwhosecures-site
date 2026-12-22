---
title: A landing zone for sensitive data and AI
claim: How I set up a cloud estate for an AI data pipeline so that the boundary, the identities and the release path exist before the first record arrives.
evidence: Separate accounts for logging, audit, development, test and production, sign-in federated to the company directory, a guarded root account, and a production release that needs a second pair of eyes.
kind: Cloud and data
art: landing
artAlt: Linocut of a closed canal lock with a red narrowboat waiting inside
frameworks:
  - Account separation
  - Federated identity
  - Release approval
  - Cost control
order: 2
fresh: true
related: []
---

## The problem

A business has years of email and spreadsheets and wants to ask questions of them. The quick route is one cloud account, one admin and a script. It works in a demo. Then the same account holds production data, test data, logs and the credentials for all three.

Business email is commercially sensitive. It holds prices, customers and terms. The environment has to be right before the data goes in, because data is hard to take back out.

## Boundaries first

- **Separate accounts, not folders.** Logging, audit, development, test and production are different accounts. A mistake in one has a wall around it.
- **Guardrails above the accounts.** Rules that nobody should break, such as switching off audit logs or making storage public, are set at the organization level where a project admin cannot remove them.
- **A guarded root.** The root identity is protected by a passkey, lives in a vault and is not used for daily work.

## People sign in as themselves

Access comes from the company directory, so there are no long-lived cloud passwords to forget about. When somebody leaves, access ends in one place. Cloud work uses its own named identities, separate from the account a person reads email with.

Rights follow the job. An analyst can query. A builder can build in development. Nobody holds production admin because it was convenient during setup, and I go back and remove the rights that were.

The [sample identity model](/samples/identity/) shows who can do what in each environment, with an evidence pack to download.

## The pipeline

Email arrives through a scoped connection that can read the agreed mailboxes and no others. Old archives come in through a landing area that accepts uploads and nothing else. Documents are read by a model, facts are stored with a link back to the source message, and people query the facts.

That link matters. A number a model extracted is a claim until someone can open the email it came from.

## Releasing to production

Code reaches production through a pipeline. The person who wrote a change is not the person who approves it. Where a paid approval feature is not in the budget, the approval step moves into the cloud account itself. The control stays and the tool changes.

## What the owner sees first

Cost. I estimate processing cost on a small sample before the full run, then set budget alerts. A pipeline that works and costs ten times the estimate is still a failed pipeline.
