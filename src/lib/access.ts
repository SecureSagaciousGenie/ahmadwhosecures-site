// Author: Ahmad Shaukat
// A sample access model for an invented company: people, an AI agent and a release pipeline
// across three environments. It describes no real organisation's configuration.
export type Verdict = 'Allowed' | 'Approval' | 'Denied';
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
  ['analyst', 'Analyst', 'Asks questions of the data'],
  ['builder', 'Builder', 'Writes the code'],
  ['agent', 'AI agent', 'Reads documents, drafts answers'],
  ['pipeline', 'Release pipeline', 'Ships what was approved'],
  ['leaver', 'Former employee', 'Left last Friday'],
];

const d = (verdict: Verdict, layer: string, why: string): Decision => ({ verdict, layer, why });
const none = 'No policy allows it';

export function decide(who: Who, act: Act, env: Env): Decision {
  if (who === 'leaver')
    return d('Denied', 'Sign-in', 'The directory account is disabled, so there is no session to check. One switch closed every environment, because no separate cloud user or access key was ever created.');
  if (act === 'audit')
    return d('Denied', 'Organization guardrail', 'An explicit deny sits above the account. It holds even for an account administrator, so nobody working here can hide what they did.');

  if (who === 'agent') {
    if (act === 'perms') return d('Denied', 'Permissions boundary', 'The boundary denies identity changes outright. If someone tricks the agent through a document it reads, it still cannot give itself more access.');
    if (act === 'deploy') return d('Denied', none, 'The agent drafts answers. It has no path to change the code it runs on.');
    if (act === 'read') return d('Allowed', 'Agent role', `The ${env === 'prod' ? 'production' : env} agent has its own role and sees one approved folder in this environment. It cannot reach the other two.`);
    return env === 'prod'
      ? d('Approval', 'Agent role', 'The agent may write to a proposals table and nowhere else. A named person reads the proposal and applies it, under their own identity.')
      : d('Allowed', 'Agent role', 'Proposals can be applied automatically here, because the data is synthetic and the environment can be rebuilt.');
  }
  if (who === 'pipeline') {
    if (act === 'read' || act === 'write') return d('Denied', none, 'It ships code. It has never needed to see a record, so it cannot.');
    if (env === 'prod') return d('Approval', 'Release gate', act === 'deploy' ? 'It waits for a person who did not write the change. It then uses a short-lived credential, with no stored key.' : 'Roles are code. A change to one is reviewed like any other release, by someone who did not write it.');
    return d('Allowed', 'Pipeline role', act === 'deploy' ? 'It signs in with a short-lived credential tied to one repository and one branch.' : 'It may create roles only with the permissions boundary attached, so it cannot make one stronger than itself.');
  }
  if (act === 'perms') return d('Denied', none, 'People do not edit permissions by hand. They propose a change in code, and the pipeline applies it after review.');
  if (who === 'analyst') {
    if (act === 'read' && env === 'prod') return d('Allowed', 'Analyst role', 'Query access to curated tables, for one working session. Raw documents stay out of reach.');
    return d('Denied', env === 'prod' ? none : 'No assignment', env === 'prod' ? 'The job is to read. Nothing in the role writes or releases.' : 'Analysts are not assigned to this environment. It holds synthetic data, so they would learn nothing from it.');
  }
  if (env === 'dev') return d('Allowed', 'Builder role', 'This is where builders work. The data is synthetic, so a mistake costs an afternoon.');
  if (act === 'read') return env === 'test' ? d('Allowed', 'Builder role', 'Builders can look at test results. Only the pipeline changes what runs here.') : d('Approval', 'Time-boxed access', 'For a live fault only. Someone else approves it, it lasts one hour, and the session is logged under the builder\'s own name.');
  return d('Denied', none, act === 'deploy' ? 'Builders do not release their own code outside development. The pipeline does.' : 'Nobody edits this data by hand, builders included.');
}
