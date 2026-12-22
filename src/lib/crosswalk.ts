// Author: Ahmad Shaukat
// One set of controls read through several audits. References are identifiers only, on my reading.
export const audits = [
  ['iso', 'ISO/IEC 27001', 'You get a certificate showing that you run a security management system. Annex A is the list of controls, and you explain any that you leave out.'],
  ['soc2', 'SOC 2', 'You get a report from a CPA firm. Type 1 covers how the controls are designed on one date. Type 2 covers how they worked over a period, so you need evidence for all of it.'],
  ['soc1', 'SOC 1', 'A CPA report on controls that affect your customers\' financial statements. There is no fixed list of controls. You write the objectives, and the IT ones usually cover access, change and operations.'],
  ['pci', 'PCI DSS', 'Version 4.0.1. Detailed requirements for anyone who stores, handles or can affect card data. Keeping card data out of your systems removes a lot of the work.'],
  ['nist', 'NIST SP 800-171', '110 requirements for protecting controlled unclassified information, and the basis of CMMC Level 2. References here are to Rev 2.'],
  ['ai', 'AI standards', 'ISO/IEC 42001 if you need a certificate, the NIST AI RMF for a method and the OWASP list for testing. You still need the ordinary security controls underneath.'],
] as const;
export type Audit = (typeof audits)[number][0];

export const controls: { name: string; does: string; file: string; refs: Record<Audit, string>; extra: Partial<Record<Audit, string>> }[] = [
  {
    name: 'Sign-in and MFA',
    does: 'MFA for everyone, phishing-resistant MFA for admins and old protocols blocked.',
    file: 'Policy export and a sign-in log sample',
    refs: { iso: 'A.5.17, A.8.5', soc2: 'CC6.1', soc1: 'Logical access objective', pci: '8.4.1, 8.4.2, 8.4.3', nist: '3.5.3', ai: '42001 A.9.2' },
    extra: { pci: 'MFA applies to all access into the card data environment, including people who aren\'t admins.', ai: 'This covers people using the assistant. Agents need their own identity.' },
  },
  {
    name: 'Access reviews',
    does: 'One role per job, an owner for each grant, scheduled reviews and same-day closure for leavers.',
    file: 'Signed access review and leaver tickets',
    refs: { iso: 'A.5.15, A.5.18, A.8.2', soc2: 'CC6.2, CC6.3', soc1: 'Logical access objective', pci: '7.2.4, 8.2.5', nist: '3.1.1, 3.1.5', ai: '42001 A.9.2, OWASP LLM06' },
    extra: { soc2: 'For a Type 2 report you need every review in the period. A missed quarter is likely to be reported as an exception.', soc1: 'Expect most of the questions to be about who can change financial data.', pci: 'User access is reviewed at least every six months.', ai: 'Include agents in the same review as people.' },
  },
  {
    name: 'Data loss prevention',
    does: 'Labels, plus rules on mail, uploads, removable media and AI prompts.',
    file: 'Rule export and a month of matches',
    refs: { iso: 'A.5.12, A.5.14, A.8.12', soc2: 'CC6.7, C1.1', soc1: 'Only where it touches financial data', pci: '3.4.2, 4.2.2, 12.5.2', nist: '3.1.3, 3.8.7', ai: '42001 A.7, OWASP LLM02' },
    extra: { soc2: 'C1.1 applies only if Confidentiality is in scope.', pci: 'The matches also help you check that card data hasn\'t spread outside the systems you listed.', ai: 'Apply the same rules to prompts.' },
  },
  {
    name: 'Email protection',
    does: 'SPF, DKIM and DMARC, impersonation rules and automatic encryption.',
    file: 'DNS records, mail rule export and quarantine report',
    refs: { iso: 'A.5.14, A.8.7, A.8.23', soc2: 'CC6.7, CC6.8', soc1: 'Supports payment and change-of-details controls', pci: '5.4.1, 4.2.2, 12.6.3.1', nist: '3.13.8, 3.14.2', ai: 'OWASP LLM01' },
    extra: { pci: 'On my reading, 5.4.1 needs an automated control as well as training.', ai: 'If an agent reads the inbox, treat every email as untrusted input.' },
  },
  {
    name: 'Logging and review',
    does: 'Logs collected centrally where admins can\'t edit them, with alerts that a person follows up.',
    file: 'Coverage report, retention setting and reviewed alerts',
    refs: { iso: 'A.8.15, A.8.16', soc2: 'CC7.2, CC7.3', soc1: 'Computer operations objective', pci: '10.2.1, 10.4.1, 10.5.1', nist: '3.3.1, 3.3.5', ai: '42001 A.6.2.8, AI RMF Manage 4.1' },
    extra: { pci: 'Keep twelve months, with the last three available straight away.', ai: 'Record what the agent read, what it suggested and who approved the action.' },
  },
  {
    name: 'Change approval',
    does: 'Someone other than the author approves each production change.',
    file: 'Change record with approver, test and rollback',
    refs: { iso: 'A.8.32', soc2: 'CC8.1', soc1: 'Change management objective', pci: '6.5.1', nist: '3.4.3', ai: '42001 A.6.2' },
    extra: { soc1: 'Often sampled heavily, because a bad change can affect the figures.', ai: 'Treat a new model version or a new prompt as a change.' },
  },
  {
    name: 'Supplier management',
    does: 'Who holds which data, their own audit reports and which duties stay with you.',
    file: 'Supplier register with responsibility matrix',
    refs: { iso: 'A.5.19 to A.5.23', soc2: 'CC9.2', soc1: 'Subservice organizations', pci: '12.8.1 to 12.8.5', nist: 'CMMC scoping, service providers', ai: '42001 A.10.3, AI RMF Govern 6.1' },
    extra: { soc1: 'Your supplier\'s report lists controls it expects you to run. Check that you do.', pci: 'Keep a written split of who meets which requirement.', ai: 'Ask whether your data is used to train their model, and get the answer into the contract.' },
  },
  {
    name: 'Incident response',
    does: 'A written runbook, named roles and at least one exercise a year.',
    file: 'Runbook, exercise record and closed cases',
    refs: { iso: 'A.5.24, A.5.26', soc2: 'CC7.4, CC7.5', soc1: 'Computer operations objective', pci: '12.10.1, 12.10.2', nist: '3.6.1, 3.6.3', ai: '42001 A.8.4, AI RMF Manage 2.4' },
    extra: { pci: 'The card brands have their own notification rules, so put their contacts in the plan.', ai: 'Know how to switch the system off and who is allowed to do it.' },
  },
];
