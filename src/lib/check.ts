// Author: Ahmad Shaukat
// The audit check. Each audit has its own eight questions, in the order I would fix them.
// References are identifiers only, on my reading of each standard.
import { controls } from './crosswalk';

export interface Question {
  name: string;
  question: string;
  first: string;
  file: string;
  ref?: string;
}
type Row = [name: string, question: string, first: string, file: string, ref?: string];
const rows = (list: Row[]): Question[] => list.map(([name, question, first, file, ref]) => ({ name, question, first, file, ref }));

const evidence = (name: string) => {
  const control = controls.find((c) => c.name === name);
  if (!control) throw new Error(`No control named ${name}`);
  return control.file;
};

export const sets: { id: string; label: string; questions: Question[] }[] = [
  {
    id: 'any',
    label: 'A customer or insurer',
    questions: rows([
      ['Sign-in and MFA', 'Does every person sign in with MFA, admins included?', 'Export a month of sign-in logs and look for accounts that got in without MFA.', evidence('Sign-in and MFA')],
      ['Access reviews', 'Has someone reviewed who can open what in the last six months, and kept the record?', 'List every admin account and everyone who left this year. Check that each one should still work.', evidence('Access reviews')],
      ['Email protection', 'Would a fake email from your own domain be stopped?', "Look up your DMARC record. If there isn't one, or it says p=none, fix that first.", evidence('Email protection')],
      ['Logging and review', 'If an account was misused three months ago, could you still see what it did?', 'Check how long each system keeps its logs. The default is often shorter than people expect.', evidence('Logging and review')],
      ['Data loss prevention', 'Would you know if someone pasted a customer list into an AI chatbot?', 'Turn on a warning rule for card, bank and ID numbers, and read what it catches for two weeks.', evidence('Data loss prevention')],
      ['Incident response', 'Have you practiced a security incident in the last year?', 'Run a one-hour exercise: a mailbox is taken over on a Friday afternoon. Write down where people got stuck.', evidence('Incident response')],
      ['Supplier management', 'Do you have one list of the suppliers that hold your data?', "Ask finance for every software payment this year. You'll find suppliers that nobody listed.", evidence('Supplier management')],
      ['Change approval', 'Does a second person approve changes to production, with a record?', 'Pick the last five changes and try to find who approved each one.', evidence('Change approval')],
    ]),
  },
  {
    id: 'iso',
    label: 'ISO/IEC 27001',
    questions: rows([
      ['Scope', "Can you show what's inside the certificate, and what you left out?", "Write one page: which locations, teams and systems are in, and the reason for each one that isn't.", 'Signed scope statement', 'Clause 4.3'],
      ['Risk assessment', 'Do you have a list of risks with a named owner for each?', 'Start with ten real risks. Give each one an owner and a decision.', 'Risk register and the method behind it', 'Clauses 6.1.2 and 8.2'],
      ['Statement of Applicability', 'Have you been through all 93 controls and written down which ones you use?', 'Go through Annex A in a spreadsheet: used or not, why and where the proof is.', 'Statement of Applicability', 'Clause 6.1.3 d'],
      ['Internal audit', "Has someone who didn't do the work checked it?", 'Ask a colleague from another team, or an outside auditor, and give them two clauses to test.', 'Audit plan, report and findings', 'Clause 9.2'],
      ['Management review', 'Has leadership sat down and reviewed this in the last year?', 'Put an hour in the calendar. The standard lists what has to be on the agenda.', 'Minutes with decisions and names', 'Clause 9.3'],
      ['Objectives', 'Can you show a security goal and whether you hit it?', 'Pick three you can count, such as leavers closed on the same day.', 'Objectives with results', 'Clauses 6.2 and 9.1'],
      ['Corrective action', 'When something goes wrong, do you write down the cause and the fix?', 'Take the last incident and write down what happened, why and what changed.', 'Corrective action log', 'Clause 10.2'],
      ['Awareness', 'Could anyone in the company say where the security policy is?', 'Ask three people this week. Then send it to everyone and keep the list of who read it.', 'Training and reading records', 'Clauses 7.2 and 7.3'],
    ]),
  },
  {
    id: 'soc2',
    label: 'SOC 2',
    questions: rows([
      ['Scope', 'Have you decided which of the five categories you need?', 'Security is always in. Add availability, confidentiality, processing integrity or privacy only if customers ask for them.', 'Scope decision and system description', 'Trust Services Criteria'],
      ['Risk assessment', 'Did you do a risk assessment this period, and did it include fraud?', 'Add one question to your risk list: who could gain from changing the data?', 'Dated risk assessment', 'CC3.2, CC3.3'],
      ['Joiners and leavers', 'Can you match everyone who joined or left to a ticket?', 'Get the list from HR and the list from your directory. Compare them.', 'HR list, tickets and account dates', 'CC6.2, CC6.3'],
      ['Access reviews', 'Did every access review in the period happen on time?', 'Put the dates in a calendar with an owner. The auditor can pick any one of them.', 'Each review, signed and dated', 'CC6.3'],
      ['Change approval', 'Could the auditor pick any change and see who approved it?', 'Pick five at random yourself before they do.', 'Change records with approver and test', 'CC8.1'],
      ['Alerts', 'Does every alert have a name and a note against it?', "Open last week's alerts and count the ones nobody touched.", 'Alert tickets with outcomes', 'CC7.2, CC7.3'],
      ['Suppliers', "Do you read your suppliers' SOC reports?", 'Open the one from your biggest supplier and find the controls it expects you to run.', 'Reports with your review notes', 'CC9.2'],
      ['Incident response', 'Have you practiced an incident, and changed something afterwards?', 'Run one hour on a stolen laptop or a taken-over mailbox.', 'Exercise notes and the fix', 'CC7.4, CC7.5'],
    ]),
  },
  {
    id: 'soc1',
    label: 'SOC 1',
    questions: rows([
      ['Purpose', "Could a mistake in your service end up in a customer's accounts?", "If it couldn't, you may need SOC 2 instead. Ask the customer's auditor.", 'Description of the service and the figures it feeds', 'What SOC 1 covers'],
      ['Control objectives', 'Have you written down what your controls are meant to achieve?', 'Write one sentence for each step that touches the figures.', 'Control objectives, agreed by management', 'Control objectives'],
      ['Access to the figures', 'Do you know everyone who can change financial data?', 'Print the list and ask the owner to sign it.', 'Signed access list', 'Logical access'],
      ['Changes', 'Are changes to the calculations tested and approved by someone else?', 'Take the last change to a report and look for the test.', 'Change record with test results', 'Change management'],
      ['Overnight jobs', 'When a job fails at night, is there a record of the rerun?', "Look at last month's failures and see who dealt with each one.", 'Job log with reruns', 'Computer operations'],
      ['Totals', 'Do you check that what goes in matches what comes out?', "Compare one day's input total with the output total.", 'Reconciliation with a sign-off', 'Completeness and accuracy'],
      ['Suppliers', 'Do you know which suppliers are part of the service?', 'List them, and ask each one for a SOC 1 report.', 'Supplier list and their reports', 'Subservice organizations'],
      ['Customer duties', 'Have you told customers which controls are theirs?', 'Write the list. It usually starts with who they give accounts to.', 'List of customer controls', 'Complementary user entity controls'],
    ]),
  },
  {
    id: 'pci',
    label: 'PCI DSS',
    questions: rows([
      ['Where card data goes', 'Can you draw every place card data enters, moves and rests?', 'Follow one payment from start to finish and write down each system it touches.', 'Data flow diagram and scope record', '1.2.4, 12.5.2'],
      ['Security codes', 'Are you sure the three-digit code is never kept?', 'Search call recordings, email and logs. That is where it tends to turn up.', 'Search results and deletion record', '3.3.1'],
      ['MFA', 'Does everyone who gets into the card systems use MFA?', "Include the people who aren't admins. The rule covers them as well.", 'Policy export and sign-in sample', '8.4.2'],
      ['Payment page scripts', 'Do you know every script that runs on your payment page?', 'Open the page, list the scripts and write down why each one is there.', 'Script list with reasons and change alerts', '6.4.3, 11.6.1'],
      ['Outside scan', 'Do you have a passing outside scan from the last three months?', 'Book an approved scanning vendor, and leave time to fix and rescan.', 'Passing scan report', '11.3.2'],
      ['Penetration test', 'Has someone tried to break in this year, with your permission?', 'Test from outside and from inside, and retest what was fixed.', 'Test report and retest', '11.4.2, 11.4.3'],
      ['Patching', 'Are critical patches on within a month?', 'Check the install date of the last critical one.', 'Patch report with dates', '6.3.3'],
      ['Logs', 'Can you open the logs from eleven months ago?', 'Keep twelve months, with the last three ready to open.', 'Log settings and a sample', '10.5.1'],
    ]),
  },
  {
    id: 'nist',
    label: 'CMMC or NIST SP 800-171',
    questions: rows([
      ['Where CUI is', 'Can you say where controlled information comes in, sits and leaves?', 'Follow one drawing or one email from the customer and write down each place it lands.', 'CUI flow diagram', '3.1.3'],
      ['Security plan', 'Does your security plan describe the systems you run today?', "Open the plan next to the system list and mark what doesn't match.", 'System security plan', '3.12.4'],
      ['Score', 'Have you scored yourself against all 110 requirements?', "Someone signs that score, so don't count anything you can't show.", 'Assessment with a result for each requirement', '3.12.1'],
      ['Action plan', "Is there a date and an owner for everything you haven't met?", 'Turn the gaps into a plan with dates you can keep.', 'Plan of action', '3.12.2'],
      ['Encryption', 'Can you show a certificate number for the encryption that protects CUI?', 'Look each product up in the NIST validation list.', 'Cryptography sheet with certificate numbers', '3.13.11'],
      ['MFA', 'Does every network sign-in need MFA, and every admin sign-in at the keyboard?', 'Test an admin account at the machine itself. That one gets missed.', 'Policy export and sign-in log', '3.5.3'],
      ['Reporting', 'Could you report an incident to the Department within 72 hours?', 'Find out who in the company can sign in to the reporting portal today.', 'Incident runbook and a tested portal sign-in', '3.6.2, DFARS 252.204-7012'],
      ['Providers', 'Do your cloud and IT providers meet the same bar?', "Ask each one, in writing, what they're responsible for.", 'Provider register with a responsibility matrix', 'DFARS 252.204-7012, CMMC scoping'],
    ]),
  },
  {
    id: 'ai',
    label: 'AI standards',
    questions: rows([
      ['Inventory', 'Do you have a list of the AI tools in use, with an owner for each?', 'Check the web logs. There are usually more than people mention.', 'AI tool list with owners', '42001 A.4.2, AI RMF Govern 1.6'],
      ['Prompts', 'Can someone paste customer data into a public chatbot?', 'Turn on a warning for card, bank and ID numbers, and read what it catches.', 'Rule export and a month of matches', '42001 A.9.2, OWASP LLM02'],
      ['Supplier training', 'Does the supplier train its model on your data?', 'Ask for the answer in the contract.', 'Contract clause or settings export', '42001 A.10.3, AI RMF Govern 6.1'],
      ['Impact', 'Have you written down who could be harmed if it gets something wrong?', 'Take one use, such as sorting job applicants, and list what a wrong answer does to that person.', 'Impact assessment', '42001 A.5.2'],
      ['Agent access', 'Does each agent have its own account with only what it needs?', "Find the agents that run under a person's account and start with those.", 'Agent register and permissions', 'OWASP LLM06'],
      ['Hidden instructions', 'Would an instruction hidden in an email change what it does?', 'Put one in a test email and see.', 'Test notes and the limits that held', 'OWASP LLM01'],
      ['Approval', "Does a person approve anything that can't be undone?", 'List the actions that send, pay, delete or change access. Put a person in front of each one.', 'Approval log', 'AI RMF Map 3.5, OWASP LLM06'],
      ['Off switch', 'Can you switch it off, and does more than one person know how?', 'Try it on a quiet afternoon.', 'Off-switch steps and a test date', 'AI RMF Manage 2.4'],
    ]),
  },
];
for (const s of sets) if (s.questions.length !== 8) throw new Error(`${s.id} needs eight questions`);
