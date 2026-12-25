// Author: Ahmad Shaukat
// Experience, skills and credentials, shared by the About and Resume pages. Only the resume shows the points.
export const experience: { setting: string; role: string; work: string; points?: string[]; href?: string; link?: string }[] = [
  {
    setting: 'US defense contractor',
    role: 'Principal Information Security Engineer',
    work: 'Run the security program: CMMC, NIST SP 800-171, DFARS and ISO/IEC 27001:2022, with identity, endpoint, detection, forensics and cloud engineering.',
    points: [
      'Write the security plan, the policies and the evidence for assessments, and answer customer security questionnaires.',
      'Engineer the controls behind them: sign-in policies, device rules, email protection and data loss prevention.',
      'Run detection against current threat feeds, and lead forensics and incident response.',
      'Find weaknesses, rank them by how an attacker would use them and follow each fix to the end.',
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
    setting: 'Network and IT services, Australia',
    role: 'Network Engineer',
    work: 'Network engineering and support at carrier and data center sites.',
    points: [
      'Supported a Fortune 500 healthcare company as a third-party contractor, and kept its access and firewall rules in line with HIPAA and PCI DSS.',
      'Worked on the floor for a global data center operator and helped move it off its legacy switches.',
      'Worked on a troubleshooting project with a state forensics lab.',
    ],
  },
];

export const credentials = [
  { name: 'Degree', detail: 'Bachelor of Information Technology (Network Security), TAFE NSW' },
];

export const skills = [
  ['Leadership', 'Incident calls, board reporting, recovery drills, service levels'],
  ['Compliance', 'CMMC, NIST SP 800-171 Rev 2 and 3, DFARS 252.204-7012, ISO/IEC 27001:2022, ISO 19011 internal audit. Controls mapped to SOC 1, SOC 2 and PCI DSS'],
  ['AI security', 'Prompt and data controls for AI assistants, agent permissions, usage policy, mapped to ISO/IEC 42001, the NIST AI RMF and the OWASP list'],
  ['Email security', 'Sender checks, impersonation rules, encryption, forwarding limits'],
  ['Identity', 'Access policy, phishing-resistant sign-in, privileged access'],
  ['Detection', 'Log platforms, rules mapped to MITRE ATT&CK, threat feeds, AI triage'],
  ['Forensics', 'Triage collection, timeline analysis, signature scanning, evidence handling'],
  ['Cloud', 'Account separation, federated access, release approval, document pipelines'],
  ['Endpoint and network', 'Vulnerability management, remote management, application control, infrastructure as code, firewalls in validated mode, carrier routing'],
];
