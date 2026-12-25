// Author: Ahmad Shaukat
// Experience, skills and credentials, shared by the About and Resume pages. Only the resume shows the points.
export const experience: { setting: string; role: string; work: string; points?: string[]; href?: string; link?: string }[] = [
  {
    setting: 'Defense supplier, United States',
    role: 'Principal Information Security Engineer',
    work: 'Security and compliance program across CMMC, NIST SP 800-171, DFARS and ISO/IEC 27001:2022, with identity, endpoint, detection, forensics and cloud engineering.',
    points: [
      'Write the security plan, the policies and the evidence for assessments, and answer customer security questionnaires.',
      'Engineer the controls behind them: sign-in policies, device rules, email protection and data loss prevention.',
      'Run detection, forensics and incident response.',
    ],
  },
  {
    setting: 'Technology services',
    role: 'DevOps and Network Engineer',
    work: 'Built a pipeline that produced hardened server images from code.',
  },
  {
    setting: 'Managed service provider, US clients',
    role: 'Technical Consultant, service lead',
    work: 'Service lead for three US credit unions. Worked with their IT directors and sat in their board meetings.',
    points: [
      'Ran top-priority incidents across support, network, systems and security teams, and directed field technicians in the US.',
      'Worked security alerts on a managed platform to agreed response times.',
      'Ran mock drills for business continuity and disaster recovery, and got the IT side ready for federal examiners.',
      'Followed exam and penetration test findings until the fix was tested and the client had reviewed it.',
      'Set up the daily health checks for the first-line team.',
      'Prepared weekly and monthly reports on service levels, system health, tickets and engineer hours, and checked that billing matched.',
    ],
    href: '/work/incident-command/',
    link: 'How I ran those calls',
  },
  {
    setting: 'Network services provider',
    role: 'Network Engineer',
    work: 'Network engineering in telecom carrier and data center environments.',
  },
];

export const credentials = [
  { name: 'Degree', detail: 'Bachelor of Information Technology (Network Security), TAFE NSW' },
];

export const skills = [
  ['Leadership', 'Top-priority incident calls, board and client reporting, recovery drills, service levels, field technicians'],
  ['Compliance', 'CMMC, NIST SP 800-171 Rev 2 and Rev 3, DFARS 252.204-7012, ISO/IEC 27001:2022, ISO 19011 internal audit. Controls mapped to SOC 1, SOC 2 and PCI DSS'],
  ['AI security', 'Prompt and data controls for AI assistants, agent permissions, usage policy, mapped to ISO/IEC 42001, the NIST AI RMF and the OWASP list'],
  ['Email security', 'Sender authentication, impersonation rules, automatic encryption, limits on forwarding'],
  ['Identity', 'Access policy design, phishing-resistant sign-in, single sign-on, privileged access, device compliance'],
  ['Detection', 'Log platforms, custom rules mapped to MITRE ATT&CK, case management, AI agents with approval gates'],
  ['Forensics', 'Triage collection, timeline analysis, signature scanning, evidence handling'],
  ['Cloud', 'Account separation, federated access, release approval, document pipelines'],
  ['Endpoint and network', 'Remote management, application control, infrastructure as code, firewalls in validated mode, carrier routing'],
];
