import { Project, ProjectCategory, Service } from './types';

export const COMPANY_NAME = "SDAC";
export const COMPANY_FULL_NAME = "Shivam Dixit Architect and Constructions";
export const TAGLINE = "Designing spaces. Building trust.";
export const CONTACT_PHONE = "+91-9634242189";
export const CONTACT_EMAIL = "info@s-dac.com";
export const CONTACT_ADDRESS = "1st Floor, Moti Manzil, 1B, National Highway 2, Krishna Nagar, Mathura, Uttar Pradesh 281004";

export const SERVICES: Service[] = [
  {
    id: 'arch-design',
    title: 'Architectural Design',
    description: 'Comprehensive design solutions that blend functionality with aesthetic excellence. We create blueprints that maximize space utility and structural integrity.',
    iconName: 'pen-tool',
  },
  {
    id: 'construction',
    title: 'Construction Services',
    description: 'End-to-end execution for residential and commercial projects. We ensure top-tier material quality, strict timeline adherence, and transparent costing.',
    iconName: 'hammer',
  },
  {
    id: 'interior',
    title: 'Interior Design',
    description: 'Transforming indoor spaces into living art. Our interior services cover layout planning, furniture selection, lighting, and decor curation.',
    iconName: 'sofa',
  },
  {
    id: 'consultancy',
    title: 'Planning & Consultancy',
    description: 'Expert advice on regulatory approvals, land use planning, and project feasibility to ensure your investment is secure and compliant.',
    iconName: 'clipboard-list',
  },
  {
    id: '3d-vis',
    title: '3D Visualization',
    description: 'Photorealistic 3D renders and walkthroughs allowing you to visualize your dream project in vivid detail before construction begins.',
    iconName: 'box',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'The Vertex Residence',
    category: ProjectCategory.RESIDENTIAL,
    location: 'Lucknow, Gomti Nagar',
    image: 'https://picsum.photos/id/10/800/600', // Architecture/Nature placeholder
    description: 'A modern contemporary villa designed for a family of six, focusing on open courtyards and sustainable ventilation systems.',
    area: '4,500 Sq. Ft.',
    year: '2023'
  },
  {
    id: 'p2',
    title: 'Skyline Corporate Hub',
    category: ProjectCategory.COMMERCIAL,
    location: 'Noida, Sector 62',
    image: 'https://picsum.photos/id/48/800/600', // Structure placeholder
    description: 'A G+4 commercial complex optimized for co-working spaces, featuring energy-efficient glass facades and ample parking.',
    area: '12,000 Sq. Ft.',
    year: '2024'
  },
  {
    id: 'p3',
    title: 'Zenith Interiors',
    category: ProjectCategory.INTERIOR,
    location: 'Kanpur, Swaroop Nagar',
    image: 'https://picsum.photos/id/201/800/600', // Interior-ish
    description: 'Minimalist interior renovation for a luxury apartment, utilizing warm wood tones and bespoke furniture pieces.',
    area: '2,200 Sq. Ft.',
    year: '2023'
  },
  {
    id: 'p4',
    title: 'Green Valley Farmhouse',
    category: ProjectCategory.RESIDENTIAL,
    location: 'Bithoor Road',
    image: 'https://picsum.photos/id/75/800/600',
    description: 'A rustic yet modern farmhouse retreat utilizing locally sourced brick and stone, blending seamlessly with the landscape.',
    area: '6,000 Sq. Ft.',
    year: '2022'
  },
  {
    id: 'p5',
    title: 'Apex Retail Store',
    category: ProjectCategory.INTERIOR,
    location: 'Mall Road, Kanpur',
    image: 'https://picsum.photos/id/364/800/600',
    description: 'High-end retail interior design focusing on customer flow, product lighting, and premium material finishes.',
    area: '1,500 Sq. Ft.',
    year: '2023'
  },
  {
    id: 'p6',
    title: 'Riverview Apartments',
    category: ProjectCategory.RESIDENTIAL,
    location: 'Ganga Barrage',
    image: 'https://picsum.photos/id/122/800/600',
    description: 'Design and structural consultancy for a riverside apartment complex maximizing views and flood safety.',
    area: '25,000 Sq. Ft.',
    year: '2021'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Architect-Led Execution",
    description: "Unlike standard contractors, our projects are led by qualified architects ensuring design fidelity from paper to reality."
  },
  {
    title: "Transparent Costing",
    description: "No hidden charges. We provide detailed BOQs (Bill of Quantities) upfront so you know exactly where every rupee goes."
  },
  {
    title: "Timely Delivery",
    description: "We use modern project management techniques to ensure your home or office is handed over on the promised date."
  },
  {
    title: "Quality First",
    description: "We never compromise on materials. From cement grades to finishing fittings, only approved brands are used."
  }
];