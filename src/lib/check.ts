// Author: Ahmad Shaukat
// The audit check: one question per control, in the order I would fix them.
import { controls } from './crosswalk';

const ask: [string, string, string][] = [
  ['Sign-in and MFA', 'Does every person sign in with MFA, admins included?', 'Export a month of sign-in logs and look for accounts that got in without MFA.'],
  ['Access reviews', 'Has someone reviewed who can open what in the last six months, and kept the record?', 'List every admin account and everyone who left this year. Check that each one should still work.'],
  ['Email protection', 'Would a fake email from your own domain be stopped?', "Look up your DMARC record. If there isn't one, or it says p=none, fix that first."],
  ['Logging and review', 'If an account was misused three months ago, could you still see what it did?', 'Check how long each system keeps its logs. The default is often shorter than an auditor expects.'],
  ['Data loss prevention', 'Would you know if someone pasted a customer list into an AI chatbot?', 'Turn on a warning rule for card, bank and ID numbers, and read what it catches for two weeks.'],
  ['Incident response', 'Have you practiced a security incident in the last year?', 'Run a one-hour exercise: a mailbox is taken over on a Friday afternoon. Write down where people got stuck.'],
  ['Supplier management', 'Do you have one list of the suppliers that hold your data?', "Ask finance for every software payment this year. You'll find suppliers that nobody listed."],
  ['Change approval', 'Does a second person approve changes to production, with a record?', 'Pick the last five changes and try to find who approved each one.'],
];

export const questions = ask.map(([name, question, first]) => {
  const control = controls.find((c) => c.name === name);
  if (!control) throw new Error(`No control named ${name}`);
  return { name, question, first, file: control.file, refs: control.refs };
});
