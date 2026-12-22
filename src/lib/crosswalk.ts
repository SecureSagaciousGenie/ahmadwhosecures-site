// Author: Ahmad Shaukat
// One set of controls read through several audits. References are identifiers only, on my reading.
export const audits = [
  ['iso', 'ISO/IEC 27001', 'A certificate, from an accredited body, that you run a security management system. Annex A is the control list, and you justify whatever you leave out.'],
  ['soc2', 'SOC 2', 'A report by a CPA firm. Type 1 looks at design on one day. Type 2 looks at whether the controls worked over a period, so the evidence has to cover months.'],
  ['soc1', 'SOC 1', 'A CPA report about controls that matter to your customers\' financial statements. There is no fixed control list. You write the objectives, and the IT ones usually cover access, change and operations.'],
  ['pci', 'PCI DSS', 'Version 4.0.1. A detailed rule book for anyone who stores, handles or can affect card data. The cheapest control is to keep card data out.'],
  ['nist', 'NIST SP 800-171', '110 requirements for controlled unclassified information, and the basis of CMMC Level 2. References here are to Rev 2.'],
  ['ai', 'AI standards', 'ISO/IEC 42001 for a certificate, the NIST AI RMF for a method and the OWASP list for testing. They sit on top of the security controls and do not replace them.'],
] as const;
export type Audit = (typeof audits)[number][0];

export const controls: { name: string; does: string; file: string; refs: Record<Audit, string>; extra: Partial<Record<Audit, string>> }[] = [
  {
    name: 'Strong sign-in',
    does: 'MFA for everyone, phishing-resistant for admins, old protocols blocked.',
    file: 'Policy export and a sign-in log sample',
    refs: { iso: 'A.5.17, A.8.5', soc2: 'CC6.1', soc1: 'Logical access objective', pci: '8.4.1, 8.4.2, 8.4.3', nist: '3.5.3', ai: '42001 A.9.2' },
    extra: { pci: 'MFA for all access into the card data environment, not only for admins.', ai: 'Covers the people who use the assistant. Agents need their own identity.' },
  },
  {
    name: 'Access that gets reviewed',
    does: 'One role per job, an owner for every grant, a review on a schedule, leavers closed the same day.',
    file: 'Signed access review and leaver tickets',
    refs: { iso: 'A.5.15, A.5.18, A.8.2', soc2: 'CC6.2, CC6.3', soc1: 'Logical access objective', pci: '7.2.4, 8.2.5', nist: '3.1.1, 3.1.5', ai: '42001 A.9.2, OWASP LLM06' },
    extra: { soc2: 'For a Type 2 report, every review in the period has to exist. A missing quarter is an exception.', soc1: 'The auditor will focus on who can change financial data.', pci: 'User access reviewed at least every six months.', ai: 'Agents go in the same review as people.' },
  },
  {
    name: 'Data stopped at the exit',
    does: 'Labels, and rules on mail, uploads, removable media and AI prompts.',
    file: 'Rule export and a month of matches',
    refs: { iso: 'A.5.12, A.5.14, A.8.12', soc2: 'CC6.7, C1.1', soc1: 'Only where it touches financial data', pci: '3.4.2, 4.2.2, 12.5.2', nist: '3.1.3, 3.8.7', ai: '42001 A.7, OWASP LLM02' },
    extra: { soc2: 'C1.1 applies only if you put Confidentiality in scope.', pci: 'Use the matches to prove card data is not where you said it is not.', ai: 'Extend the same rules to what people type into a prompt.' },
  },
  {
    name: 'Email you can trust',
    does: 'SPF, DKIM and DMARC at reject, impersonation rules, automatic encryption.',
    file: 'DNS records, mail rule export and quarantine report',
    refs: { iso: 'A.5.14, A.8.7, A.8.23', soc2: 'CC6.7, CC6.8', soc1: 'Supports payment and change-of-details controls', pci: '5.4.1, 4.2.2, 12.6.3.1', nist: '3.13.8, 3.14.2', ai: 'OWASP LLM01' },
    extra: { pci: 'An automated anti-phishing control is required. Training alone does not meet 5.4.1.', ai: 'If an agent reads the inbox, every email is untrusted input.' },
  },
  {
    name: 'Logs someone reads',
    does: 'Central collection, protected from admins, with alerts a person answers.',
    file: 'Coverage report, retention setting and reviewed alerts',
    refs: { iso: 'A.8.15, A.8.16', soc2: 'CC7.2, CC7.3', soc1: 'Computer operations objective', pci: '10.2.1, 10.4.1, 10.5.1', nist: '3.3.1, 3.3.5', ai: '42001 A.6.2.8, AI RMF Manage 4.1' },
    extra: { pci: 'Twelve months kept, with the last three ready to search.', ai: 'Record what the agent read, proposed and did, and who approved it.' },
  },
  {
    name: 'Change with a second person',
    does: 'Nobody releases their own work to production.',
    file: 'Change record with approver, test and rollback',
    refs: { iso: 'A.8.32', soc2: 'CC8.1', soc1: 'Change management objective', pci: '6.5.1', nist: '3.4.3', ai: '42001 A.6.2' },
    extra: { soc1: 'Often the most heavily sampled area, because a bad change can alter the numbers.', ai: 'A new model version or a new prompt is a change too.' },
  },
  {
    name: 'Suppliers on a list',
    does: 'Who holds what data, their own reports, and which duties stay with you.',
    file: 'Supplier register with responsibility matrix',
    refs: { iso: 'A.5.19 to A.5.23', soc2: 'CC9.2', soc1: 'Subservice organizations', pci: '12.8.1 to 12.8.5', nist: 'CMMC scoping, service providers', ai: '42001 A.10.3, AI RMF Govern 6.1' },
    extra: { soc1: 'Read the controls your supplier\'s report expects you to run.', pci: 'A written split of who meets which requirement.', ai: 'Ask whether your data trains their model, and get the answer in the contract.' },
  },
  {
    name: 'Incidents that are rehearsed',
    does: 'A runbook, named roles and at least one practice a year.',
    file: 'Runbook, exercise record and closed cases',
    refs: { iso: 'A.5.24, A.5.26', soc2: 'CC7.4, CC7.5', soc1: 'Computer operations objective', pci: '12.10.1, 12.10.2', nist: '3.6.1, 3.6.3', ai: '42001 A.8.4, AI RMF Manage 2.4' },
    extra: { pci: 'The card brands have their own notification rules. Put the contacts in the plan.', ai: 'Know how to switch the system off, and who is allowed to.' },
  },
];
