// Author: Ahmad Shaukat
// A sample access model for an invented company: people, an AI agent and a release pipeline
// across three environments. It describes no real organization's configuration.
export type Verdict = 'Allowed' | 'Needs approval' | 'Denied';
export type Env = 'dev' | 'test' | 'prod';
export type Act = 'read' | 'write' | 'deploy' | 'perms' | 'audit';
export type Who = 'analyst' | 'builder' | 'agent' | 'pipeline' | 'leaver';
export interface Decision {
  verdict: Verdict;
  layer: string;
  why: string;
}

export const envs: [Env, string][] = [
  ['dev', 'Development'],
  ['test', 'Test'],
  ['prod', 'Production'],
];
export const acts: [Act, string][] = [
  ['read', 'Read data'],
  ['write', 'Write data'],
  ['deploy', 'Release code'],
  ['perms', 'Change permissions'],
  ['audit', 'Stop the audit log'],
];
export const whos: [Who, string, string][] = [
  ['analyst', 'Analyst', 'Queries the data'],
  ['builder', 'Builder', 'Writes the code'],
  ['agent', 'AI agent', 'Reads documents and drafts answers'],
  ['pipeline', 'Release pipeline', 'Deploys approved code'],
  ['leaver', 'Former employee', 'Left last Friday'],
];

const subject: Record<Who, string> = {
  analyst: 'an analyst',
  builder: 'a builder',
  agent: 'the AI agent',
  pipeline: 'the release pipeline',
  leaver: 'a former employee',
};
const place: Record<Env, string> = { dev: 'in development', test: 'in test', prod: 'in production' };

/** The question a cell answers, in plain words. */
export const ask = (who: Who, act: Act, env: Env) => {
  const label = acts.find(([a]) => a === act)![1];
  return `Can ${subject[who]} ${label[0].toLowerCase()}${label.slice(1)} ${place[env]}?`;
};

const d = (verdict: Verdict, layer: string, why: string): Decision => ({ verdict, layer, why });
const none = 'No policy allows it';

export function decide(who: Who, act: Act, env: Env): Decision {
  if (who === 'leaver')
    return d('Denied', 'Sign-in', "The account was disabled on the last day, so there's no way to sign in. That one step covers all three environments, because staff don't have separate cloud logins or access keys.");
  if (act === 'audit')
    return d('Denied', 'Organization guardrail', "This is blocked above the account level, so an account administrator can't do it either.");

  if (who === 'agent') {
    if (act === 'perms') return d('Denied', 'Permissions boundary', 'The boundary blocks identity changes. If a document tricks the agent into asking for more access, the request still fails.');
    if (act === 'deploy') return d('Denied', none, "The agent reads documents and drafts answers. It has no way to change its own code.");
    if (act === 'read') return d('Allowed', 'Agent role', `The agent has a separate role in each environment. ${env === 'prod' ? 'In production' : 'Here'} it can read one approved folder.`);
    return env === 'prod'
      ? d('Needs approval', 'Agent role', 'The agent can only suggest a change. The suggestion goes into a queue, and someone on the team checks it and makes the change from their own account.')
      : d('Allowed', 'Agent role', 'Suggested changes go through without a check here, because the data is made up.');
  }
  if (who === 'pipeline') {
    if (act === 'read' || act === 'write') return d('Denied', none, "The pipeline deploys code. It doesn't need to see records, so it has no access to them.");
    if (env === 'prod') return d('Needs approval', 'Release gate', act === 'deploy' ? 'It waits until someone other than the author approves the release. Then it signs in with a short-lived credential.' : 'Roles are defined in code, so changing one is a release. Someone other than the author has to approve it.');
    return d('Allowed', 'Pipeline role', act === 'deploy' ? 'It signs in with a short-lived credential that only works for one repository and one branch.' : "It can create roles, but only with the permissions boundary attached. It can't create one with more access than it has itself.");
  }
  if (act === 'perms') return d('Denied', none, "People don't edit permissions by hand. They propose the change in code, and the pipeline applies it after a review.");
  if (who === 'analyst') {
    if (act === 'read' && env === 'prod') return d('Allowed', 'Analyst role', "Analysts can query the curated tables for one working session. They can't open the raw documents.");
    return d('Denied', env === 'prod' ? none : 'No assignment', env === 'prod' ? "Analysts only need to read, so this role can't write or release anything." : "Analysts don't get access here. It only holds test data, which is no use to them.");
  }
  if (env === 'dev') return d('Allowed', 'Builder role', 'Builders do their work here. The data is made up, so a mistake is easy to fix.');
  if (act === 'read') return env === 'test' ? d('Allowed', 'Builder role', 'Builders can look at test results. Changes to this environment come from the pipeline.') : d('Needs approval', 'Time-boxed access', "Only to fix a live fault. Someone else approves it, it lasts one hour and it's logged under the builder's name.");
  return d('Denied', none, act === 'deploy' ? 'Outside development, releases go through the pipeline.' : "This data isn't edited by hand, by builders or anyone else.");
}
