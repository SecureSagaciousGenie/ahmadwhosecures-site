---
title: What to build before the data goes in
claim: The cloud landing zone for an AI data pipeline. How I set up the accounts, sign-in and release process.
evidence: Account separation, guardrails, federated sign-in, the mail and document pipeline, production approval and cost.
kind: Cloud and data
art: landing
artAlt: Linocut of a closed canal lock with a red narrowboat waiting inside
built:
  - Account structure
  - Federated access
  - Release approval
frameworks:
  - Account separation
  - Federated identity
  - Release approval
  - Cost control
order: 4
related: []
---

A business with years of email and spreadsheets often wants to be able to ask questions of them. The quick way to build that is one cloud account, one admin and a script, and for a demo that's fine. It becomes a problem when the same account ends up holding production data, test data, the logs and the credentials for all three.

Business email has prices, customers and contract terms in it. So I set up the environment first and load the data last.

## Accounts and guardrails

Logging, audit, development, test and production are separate accounts, which keeps a mistake in one from reaching the others. A few things shouldn't be possible for anyone, like turning off the audit log or making storage public. I set those at the organization level, where a project admin can't remove them.

The root identity has a passkey, sits in a vault and isn't used for daily work.

## Sign-in

People sign in through the company directory, with a named identity for cloud work that is separate from their email account. There are no long-lived cloud passwords, and when someone leaves, their access ends in one place.

Analysts can query. Builders can build in development. During setup people tend to be given admin rights because it's quicker, so I go back afterwards and take those out. The [sample access model](/samples/identity/) has the full table, with files to download.

## The pipeline

Mail comes in through a connection that can only read the agreed mailboxes. Old archives are uploaded to a landing area that accepts files and doesn't let the uploader read anything back. A model then reads each document, and the facts it extracts are stored with a link to the source message. If someone doubts a number, they can open the email it came from.

## Releases

Code goes to production through a pipeline, and someone other than the author approves it. Some code hosting plans charge extra for that approval step. When it isn't in the budget, I move the approval into the cloud account, where it gets logged as well.

## Cost

I run a small sample first and work out the full processing cost from it. The owner sees that estimate before the full run starts, and budget alerts are set after that.
