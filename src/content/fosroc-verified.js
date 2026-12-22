// Fosroc India products verified against the manufacturer's product pages and India data sheets.
// Keep only records with a manufacturer image; unsupported catalogue rows remain in the review CSV.
const sourceCheckedOn = '2026-12-20'
const image = name => `https://www.fosroc.com/assets/productDetailImages/${name}`

export const fosrocVerified = [
  {
    slug: 'fosroc-conbextra-gp1', brand: 'fosroc', category: 'waterproofing',
    group: 'Grouts', type: 'Non-shrink grout', name: 'Fosroc Conbextra GP1',
    image: image('023-Large-Fosroc-Cementitious-Grout.jpg'),
    description: 'Free-flowing, cementitious non-shrink grout for precision grouting beneath base plates and other load-bearing units.',
    uses: ['Base plates', 'Machine foundations', 'Anchor bolts'],
    specifications: [['Type', 'Cementitious non-shrink grout'], ['Application', 'Free-flowing precision grouting'], ['Use', 'Load-bearing units and equipment bases']],
    officialSourceUrl: 'https://www.fosroc.com/product/show/conbextra-gp1',
    datasheetUrl: 'https://www.fosroc.com/product/show/conbextra-gp1', sourceCheckedOn, status: 'ready',
  },
  {
    slug: 'fosroc-renderoc-rg', brand: 'fosroc', category: 'waterproofing',
    group: 'Concrete Repair', type: 'Repair microconcrete', name: 'Fosroc Renderoc RG',
    image: image('028-Large-Fosroc-Cementitious-Repair.jpg'),
    description: 'Ready-to-use, non-shrink repair microconcrete for reinstating damaged concrete where a flowable repair material is needed.',
    uses: ['Structural repairs', 'Columns and beams', 'Concrete reinstatement'],
    specifications: [['Type', 'Cementitious repair microconcrete'], ['Form', 'Ready-to-use dry powder'], ['Application', 'Flowable concrete repair']],
    officialSourceUrl: 'https://www.fosroc.com/product/show/renderoc-rg',
    datasheetUrl: 'https://www.fosroc.com/product/show/renderoc-rg', sourceCheckedOn, status: 'ready',
  },
  {
    slug: 'fosroc-nitobond-ep', brand: 'fosroc', category: 'waterproofing',
    group: 'Bonding Agents', type: 'Epoxy bonding agent', name: 'Fosroc Nitobond EP',
    image: image('033-Large-Fosroc-Repair-Primer.jpg'),
    description: 'Solvent-free, two-component epoxy bonding agent for bonding fresh cementitious materials to existing concrete and steel.',
    uses: ['Old-to-new concrete', 'Repair overlays', 'Steel and concrete bonding'],
    specifications: [['Type', 'Two-component epoxy bonding agent'], ['Solvent', 'Solvent-free'], ['Application', 'Bonding fresh cementitious materials']],
    officialSourceUrl: 'https://www.fosroc.com/product/show/nitobond-ep',
    datasheetUrl: 'https://www.fosroc.com/product/show/nitobond-ep', sourceCheckedOn, status: 'ready',
  },
  {
    slug: 'fosroc-reebol', brand: 'fosroc', category: 'waterproofing',
    group: 'Formwork', type: 'Shuttering oil', name: 'Fosroc Reebol',
    image: image('047-Large-Fosroc-Concrete-Admixture5.jpg'),
    description: 'Chemical release agent for concrete formwork that helps produce clean demoulding and improved surface finish.',
    uses: ['Steel formwork', 'Timber formwork', 'Precast moulds'],
    specifications: [['Type', 'Chemical mould release agent'], ['Specific gravity', '0.85–0.95 at 25 °C'], ['Shelf life', '12 months in sealed packaging']],
    officialSourceUrl: 'https://www.fosroc.com/product/show/reebol',
    datasheetUrl: 'https://www.fosroc.com/product/show/reebol', sourceCheckedOn, status: 'ready',
  },
  {
    slug: 'fosroc-proofex-torchseal-3pi', brand: 'fosroc', category: 'waterproofing',
    group: 'Membranes', type: 'Torch-applied membrane', name: 'Fosroc Proofex Torchseal 3PI',
    image: image('002-Large-Fosroc-Above-Ground.jpg'),
    description: 'Torch-applied bituminous waterproofing membrane for below-ground and protected concrete waterproofing assemblies.',
    uses: ['Basements', 'Retaining walls', 'Foundation waterproofing'],
    specifications: [['Type', 'Torch-applied bituminous membrane'], ['Nominal thickness', '3 mm'], ['Reinforcement', 'Polyester reinforced']],
    officialSourceUrl: 'https://www.fosroc.com/product/show/proofex-torchseal-3pi',
    datasheetUrl: 'https://www.fosroc.com/product/show/proofex-torchseal-3pi', sourceCheckedOn, status: 'ready',
  },
]

