// Author: Ahmad Shaukat
// The five audits on the first screen: the name on the tab and the question the beam carries.
// The questions are drawn in public/art/ray-<id>.svg, so a change here needs a new drawing.
export const audits = [
  { id: 'nist', label: 'CMMC', ask: 'Where does the CUI go?' },
  { id: 'iso', label: 'ISO 27001', ask: 'Who owns each risk?' },
  { id: 'soc2', label: 'SOC 2', ask: 'Who approved this change?' },
  { id: 'pci', label: 'PCI DSS', ask: 'Where does card data go?' },
  { id: 'ai', label: 'ISO 42001', ask: 'Who owns this AI tool?' },
];
