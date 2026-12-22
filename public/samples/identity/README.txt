Sample identity evidence pack
Author: Ahmad Shaukat

The company, people, account number and data are invented. Nothing here is taken from a real environment.
The policies are teaching examples written in AWS policy syntax. Review and test them before you reuse any part.

org-guardrail.json                 Service control policy. Applies to member accounts, not to the management account.
agent-role-policy.json             What the production agent is granted.
agent-permissions-boundary.json    The ceiling on any agent role. It grants nothing by itself.
access-review.csv                  Quarterly review: every identity, its owner and the decision.
agent-action-log.csv               What the agent did, what was refused and which layer refused it.
