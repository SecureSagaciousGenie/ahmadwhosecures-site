// Author: Ahmad Shaukat
// The five audits on the first screen. `refs` has one entry for every requirement, control or criterion in the audit.
// `at` is the one left open. Its question and its proof come from the audit check, so the two never disagree.
import { sets } from './check';
import { lower } from './text';

const run = (stem: string, last: number, first = 1) => Array.from({ length: last - first + 1 }, (_, i) => `${stem}${first + i}`);
const question = (set: string, name: string) => {
  const found = sets.find((s) => s.id === set)?.questions.find((q) => q.name === name);
  if (!found) throw new Error(`No question ${name} in ${set}`);
  return { text: found.question, file: lower(found.file) };
};

const list = [
  {
    id: 'nist',
    label: 'CMMC',
    // NIST SP 800-171 Rev 2, families 3.1 to 3.14
    refs: [22, 3, 9, 9, 11, 3, 6, 9, 2, 6, 3, 4, 16, 7].flatMap((n, i) => run(`3.${i + 1}.`, n)),
    total: 110,
    unit: 'requirements',
    cols: 11,
    ref: '3.13.11',
    open: question('nist', 'Encryption'),
    ask: 'Where does the CUI go?',
  },
  {
    id: 'iso',
    label: 'ISO 27001',
    refs: [...run('A.5.', 37), ...run('A.6.', 8), ...run('A.7.', 14), ...run('A.8.', 34)],
    total: 93,
    unit: 'controls',
    cols: 11,
    ref: 'A.5.18',
    open: question('any', 'Access reviews'),
    ask: 'Who owns each risk?',
  },
  {
    id: 'soc2',
    label: 'SOC 2',
    refs: [5, 3, 4, 2, 3, 8, 5, 1, 2].flatMap((n, i) => run(`CC${i + 1}.`, n)),
    total: 33,
    unit: 'criteria',
    cols: 7,
    ref: 'CC8.1',
    open: question('soc2', 'Change approval'),
    ask: 'Who approved this change?',
  },
  {
    id: 'pci',
    label: 'PCI DSS',
    refs: run('Requirement ', 12),
    total: 12,
    unit: 'requirements',
    cols: 4,
    ref: 'Requirement 6',
    open: question('pci', 'Payment page scripts'),
    ask: 'Where does card data go?',
  },
  {
    id: 'ai',
    label: 'ISO 42001',
    refs: [
      ...run('A.2.', 4, 2), ...run('A.3.', 3, 2), ...run('A.4.', 6, 2), ...run('A.5.', 5, 2), ...run('A.6.1.', 3, 2),
      ...run('A.6.2.', 8, 2), ...run('A.7.', 6, 2), ...run('A.8.', 5, 2), ...run('A.9.', 4, 2), ...run('A.10.', 4, 2),
    ],
    total: 38,
    unit: 'controls',
    cols: 7,
    ref: 'A.10.3',
    open: question('ai', 'Supplier training'),
    ask: 'Who owns this AI tool?',
  },
];

export const audits = list.map((a) => {
  const at = a.refs.indexOf(a.ref);
  if (a.refs.length !== a.total || at < 0) throw new Error(`${a.id}: ${a.refs.length} boxes, open one at ${at}`);
  return { ...a, at, rows: Math.ceil(a.total / a.cols) };
});
