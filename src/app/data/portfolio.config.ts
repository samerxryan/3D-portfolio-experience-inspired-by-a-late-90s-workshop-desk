export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  tagline: string;
  stat: string;
  role: string;
  category: string;
  image: string;
  fallbackAssetSlot: string;
  diskColor: string;
  diskLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  externalLabel: string;
  externalUrl: string;
}

export interface SkillItem {
  id: string;
  label: string;
  glyph: string;
  category: string;
  description: string;
}

export interface ExperienceItem {
  dates: string;
  company: string;
  role: string;
  location: string;
  description?: string;
  caseStudyId?: string;
  monogram: string;
  badgeColor: string;
  badgeInk: string;
}

export interface EducationItem {
  period: string;
  school: string;
  degree: string;
  detail: string;
}

export interface AssetSlot {
  slot: string;
  type: '3D Model (GLB)' | 'Raster Image';
  status: 'Procedural Active' | 'Generated Studio Asset';
  notes: string;
}

export type ContactTabId = 'email' | 'linkedin' | 'github' | 'resume';

export interface ContactTabItem {
  id: ContactTabId;
  label: string;
  cardTitle: string;
  heading: string;
  value: string;
  href: string;
  primaryLabel: string;
  copyValue?: string;
  icon: string;
}

const CV_PDF_URL = '/assets/aistudio/CV_Samer_Rayen_Ncib_Cloud_DevOpsdocx_ecea1d16.pdf';

export const PORTFOLIO_CONFIG = {
  brand: {
    monogram: 'SR',
    name: 'Samer Rayen Ncib',
    firstName: 'Samer',
    lastName: 'Rayen Ncib',
    availability: 'Cloud & DevOps',
    roleLine:
      'Systems & Software Engineer | Cloud & DevOps Specialist | Multi-Platform Developer (Web, Mobile, Desktop)',
    heroCta: 'Explore projects',
    scrollPrompt: 'Scroll to see the work',
    topCta: 'Explore desk',
    resumeCta: 'Resume',
    cvUrl: CV_PDF_URL,
  },
  navigation: [
    {id: 'work', label: 'Work', href: '#work'},
    {id: 'about', label: 'About', href: '#about'},
    {id: 'contact', label: 'Contact', href: '#contact'},
  ] as NavItem[],
  images: {
    deskFallback: '/images/desk-fallback.jpg',
    posterWorkshop: '/images/poster-workshop.jpg',
  },
  work: {
    kicker: '01 / Academic Projects',
    heading: 'Work',
    intro:
      'Five cloud, DevOps, and virtualization projects built at Université Centrale Tunisie — from CI/CD pipelines to private OpenStack infrastructure.',
    projects: [
      {
        id: 'erp-cicd',
        slug: 'erp-cicd',
        title: 'ERP & CI/CD Pipeline',
        date: '2026',
        tagline:
          'Modular Angular & .NET ERP system containerized with Docker, GitLab CI/CD, Kubernetes prep, Terraform IaC, and Grafana monitoring.',
        stat: 'Academic project · 2026',
        role: 'Université Centrale Tunisie',
        category: 'DevOps & Full-Stack',
        image: '/images/work-erp-cicd.jpg',
        fallbackAssetSlot: 'project-erp-cicd.webp',
        diskColor: '#0b7a75',
        diskLabel: 'ERP CI/CD',
        summary:
          'Designed and deployed a modular ERP platform pairing an Angular front-end with a .NET back-end, automated through GitLab CI/CD and monitored with Grafana.',
        highlights: [
          'Containerized services with Docker and automated build/delivery via GitLab CI/CD.',
          'Prepared Kubernetes orchestration manifests and Terraform Infrastructure as Code.',
          'Configured Grafana dashboards to supervise runtime metrics and service health.',
        ],
        stack: ['Angular', '.NET', 'Docker', 'GitLab CI/CD', 'Kubernetes', 'Terraform', 'Grafana'],
        externalLabel: 'View GitHub',
        externalUrl: 'https://github.com/samerxryan',
      },
      {
        id: 'openstack-cloud',
        slug: 'openstack-cloud',
        title: 'OpenStack Private Cloud',
        date: 'December 2024',
        tagline:
          'Private cloud environment deployed on OpenStack with automated Heat provisioning and CLI management.',
        stat: 'Private Cloud · Dec 2024',
        role: 'Université Centrale Tunisie',
        category: 'Cloud Infrastructure',
        image: '/images/work-openstack-cloud.jpg',
        fallbackAssetSlot: 'project-openstack.webp',
        diskColor: '#e05d1a',
        diskLabel: 'OPENSTACK',
        summary:
          'Designed, deployed, and administered an on-premise private cloud built on OpenStack, automating compute, networking, and storage workflows.',
        highlights: [
          'Managed virtual machines (Nova), networking (Neutron), block storage (Cinder), and object storage (Swift).',
          'Automated environment provisioning using Heat orchestration templates and OpenStack CLI.',
        ],
        stack: ['OpenStack', 'Nova', 'Neutron', 'Cinder', 'Swift', 'Heat'],
        externalLabel: 'View GitHub',
        externalUrl: 'https://github.com/samerxryan',
      },
      {
        id: 'docker-proxmox',
        slug: 'docker-proxmox',
        title: 'Containers & Proxmox',
        date: 'November 2024',
        tagline:
          'Server virtualization and container orchestration lab with Docker, Docker Swarm, Kubernetes, and Proxmox.',
        stat: 'Virtualization · Nov 2024',
        role: 'Université Centrale Tunisie',
        category: 'Virtualization & Containers',
        image: '/images/work-docker-proxmox.jpg',
        fallbackAssetSlot: 'project-proxmox.webp',
        diskColor: '#2466f6',
        diskLabel: 'PROXMOX',
        summary:
          'Built and executed containerized applications while comparing single-host Docker, Swarm, and Kubernetes alongside Proxmox virtualized hosts.',
        highlights: [
          'Packaged and ran application workloads using Docker containers.',
          'Experimented with container orchestration in Docker Swarm and Kubernetes.',
          'Administered virtualized server infrastructure on Proxmox VE.',
        ],
        stack: ['Docker', 'Docker Swarm', 'Kubernetes', 'Proxmox'],
        externalLabel: 'View GitHub',
        externalUrl: 'https://github.com/samerxryan',
      },
      {
        id: 'azure-iac',
        slug: 'azure-iac',
        title: 'Azure Infrastructure (IaC)',
        date: 'Sep – Oct 2024',
        tagline:
          'Automated Microsoft Azure virtual machines and storage provisioning driven by ARM Templates.',
        stat: 'Azure IaC · 2024',
        role: 'Université Centrale Tunisie',
        category: 'Cloud Automation',
        image: '/images/work-azure-iac.jpg',
        fallbackAssetSlot: 'project-azure.webp',
        diskColor: '#1f5e42',
        diskLabel: 'AZURE ARM',
        summary:
          'Provisioned cloud compute and storage resources on Microsoft Azure using repeatable Infrastructure-as-Code ARM Templates.',
        highlights: [
          'Deployed Virtual Machines and Azure Storage accounts for structured lab workloads.',
          'Automated resource configuration and repeatable deployment through ARM Templates.',
        ],
        stack: ['Microsoft Azure', 'Virtual Machines', 'Azure Storage', 'ARM Templates'],
        externalLabel: 'View GitHub',
        externalUrl: 'https://github.com/samerxryan',
      },
      {
        id: 'aws-migration',
        slug: 'aws-migration',
        title: 'AWS App Migration',
        date: 'October 2024',
        tagline:
          'Migration scenario moving an on-premise enterprise application onto AWS EC2, S3, and RDS.',
        stat: 'AWS Migration · Oct 2024',
        role: 'Université Centrale Tunisie',
        category: 'Cloud Migration',
        image: '/images/work-aws-migration.jpg',
        fallbackAssetSlot: 'project-aws.webp',
        diskColor: '#d96b27',
        diskLabel: 'AWS MIGRATE',
        summary:
          'Studied and implemented a structured migration scenario transitioning an enterprise workload from local infrastructure to AWS cloud architecture.',
        highlights: [
          'Evaluated compute, storage, and managed database mappings for cloud readiness.',
          'Provisioned AWS EC2, Amazon S3, and Amazon RDS services for the target architecture.',
        ],
        stack: ['AWS EC2', 'Amazon S3', 'Amazon RDS'],
        externalLabel: 'View GitHub',
        externalUrl: 'https://github.com/samerxryan',
      },
    ] as ProjectItem[],
  },
  about: {
    kicker: '02 / About',
    heading: 'About',
    windowTitle: 'samer.pict',
    bio: "Cloud & DevOps and full-stack engineer focused on infrastructure automation, virtualization, and reliable web delivery. Through roles spanning systems administration at ATCT, network supervision at Tunisie Telecom, industrial monitoring platforms at CPG, and freelance development, I build practical systems from bare infrastructure and CI/CD pipelines up to responsive user interfaces.",
    portraitImage: '/assets/aistudio/photo_2026-12-19_20-27-26_cd09c69f.jpg',
    portraitAlt: 'Portrait of Samer Rayen Ncib',
    skillsLabel: 'Technical skills',
    skills: [
      {id: 'aws', label: 'AWS', glyph: 'cloud', category: 'Cloud & Infra', description: 'EC2, S3, RDS'},
      {id: 'azure', label: 'Azure', glyph: 'cloud', category: 'Cloud & Infra', description: 'VM, Storage, Azure AD, ARM Templates'},
      {id: 'openstack', label: 'OpenStack', glyph: 'layers', category: 'Cloud & Infra', description: 'Nova, Neutron, Cinder, Swift, Heat'},
      {id: 'docker', label: 'Docker', glyph: 'box', category: 'DevOps & CI/CD', description: 'Containers, Compose, Swarm'},
      {id: 'kubernetes', label: 'Kubernetes', glyph: 'grid', category: 'DevOps & CI/CD', description: 'Container orchestration'},
      {id: 'gitlab', label: 'GitLab CI/CD', glyph: 'wave', category: 'DevOps & CI/CD', description: 'Automated build & delivery pipelines'},
      {id: 'terraform', label: 'Terraform', glyph: 'cube', category: 'Infrastructure as Code', description: 'Declarative cloud provisioning'},
      {id: 'grafana', label: 'Grafana', glyph: 'grid', category: 'Monitoring & Security', description: 'Metrics & operational dashboards'},
      {id: 'zabbix', label: 'Zabbix', glyph: 'wave', category: 'Monitoring & Security', description: 'Infrastructure supervision & alerts'},
      {id: 'wazuh', label: 'Wazuh SIEM', glyph: 'check', category: 'Monitoring & Security', description: 'Security monitoring & incidents'},
      {id: 'proxmox', label: 'Proxmox', glyph: 'cube', category: 'Virtualization & Systems', description: 'Virtualized server infrastructure'},
      {id: 'linux', label: 'Ubuntu/Linux', glyph: 'code', category: 'Virtualization & Systems', description: 'System administration & CLI'},
      {id: 'winserver', label: 'Windows Server', glyph: 'desktop', category: 'Virtualization & Systems', description: 'Active Directory, DNS, DHCP, GPO'},
      {id: 'angular', label: 'Angular', glyph: 'atom', category: 'Development', description: 'Modular enterprise front-ends'},
      {id: 'react', label: 'React', glyph: 'atom', category: 'Development', description: 'Responsive UI & Next.js apps'},
      {id: 'dotnet', label: '.NET', glyph: 'brackets', category: 'Development', description: 'Modular back-end APIs'},
    ] as SkillItem[],
    education: [
      {
        period: '2026 – 2027',
        school: 'Université Centrale Tunisie',
        degree: 'Engineering Cycle in Computer Science',
        detail: 'Cloud & Virtualization track · 3rd year',
      },
      {
        period: '2021 – 2024',
        school: 'Université Centrale — Tunis, Tunisia',
        degree: "Bachelor's in Network & Computer Systems Engineering",
        detail: 'Completed degree',
      },
      {
        period: '2020',
        school: 'Lycée Mixte de Metlaoui — Gafsa, Tunisia',
        degree: 'Baccalaureate in Experimental Sciences',
        detail: 'High school diploma',
      },
    ] as EducationItem[],
    certifications: [
      'AWS Academy Graduate — AWS Academy Introduction to Cloud (December 2023).',
      'Preparation tracks (not yet claimed as earned certifications): AWS Certified Solutions Architect, AWS Certified SysOps Administrator, AWS Cloud Practitioner Essentials, and HCIA-Datacom V1.0.',
    ],
    languages: 'Arabic: Native · French: Professional · English: Professional',
  },
  experience: {
    heading: 'Experience',
    rows: [
      {
        dates: 'Mar 2021 – Present',
        company: 'Freelance',
        role: 'Web Developer & Web Designer',
        location: 'Gafsa, Tunisia · Remote',
        description:
          'Responsive web apps with React, Angular, Next.js & .NET; scalable e-commerce, SaaS, and business sites.',
        monogram: 'FL',
        badgeColor: '#0b7a75',
        badgeInk: '#f4f1e8',
      },
      {
        dates: 'Sep 2025 – Dec 2025',
        company: 'ATCT',
        role: 'Systems Administrator Intern',
        location: 'Tunis, Tunisia',
        description:
          'Agence Tunisienne de Coopération Technique — Deployed monitoring & incident tracking with Zabbix, Wazuh (SIEM), and GLPI.',
        monogram: 'AT',
        badgeColor: '#2466f6',
        badgeInk: '#ffffff',
      },
      {
        dates: 'Jan 2025 – Apr 2025',
        company: 'Tunisie Telecom',
        role: 'Network & Systems Engineering Intern',
        location: 'Tunis, Tunisia',
        description:
          'Implemented enterprise network supervision and administered VLAN, DHCP, DNS, and Windows Server environments.',
        monogram: 'TT',
        badgeColor: '#1f5e42',
        badgeInk: '#ffffff',
      },
      {
        dates: 'Feb 2024 – Jun 2024',
        company: 'CPG',
        role: 'Web Developer Intern',
        location: 'Gafsa, Tunisia',
        description:
          'Compagnie des Phosphates de Gafsa — Built a real-time industrial supervision platform using HTML, CSS, JS, Bootstrap, PHP, MySQL & Node-RED.',
        monogram: 'CPG',
        badgeColor: '#e05d1a',
        badgeInk: '#ffffff',
      },
    ] as ExperienceItem[],
  },
  contact: {
    kicker: '04 / Contact',
    heading: 'Contact',
    intro:
      'Open to connecting on Cloud Computing, DevOps, infrastructure automation, and full-stack engineering. Phone: +216 24 920 561 — fastest written reply by email.',
    availabilityFooter:
      'Cloud Computing · DevOps · Infrastructure Automation · +216 24 920 561',
    tabs: [
      {
        id: 'email',
        label: 'EMAIL',
        cardTitle: 'EMAIL',
        heading: 'The fastest way to reach me',
        value: 'samerrayenncib@gmail.com',
        href: 'mailto:samerrayenncib@gmail.com',
        primaryLabel: 'Write',
        copyValue: 'samerrayenncib@gmail.com',
        icon: 'mail',
      },
      {
        id: 'linkedin',
        label: 'LINKEDIN',
        cardTitle: 'LINKEDIN',
        heading: 'Connect on LinkedIn',
        value: 'samer-rayen-ncib',
        href: 'https://www.linkedin.com/in/samer-rayen-ncib-984b9b278',
        primaryLabel: 'Open LinkedIn',
        icon: 'work',
      },
      {
        id: 'github',
        label: 'GITHUB',
        cardTitle: 'GITHUB',
        heading: 'Projects, labs, and source code',
        value: 'github.com/samerxryan',
        href: 'https://github.com/samerxryan',
        primaryLabel: 'Open GitHub',
        icon: 'code',
      },
      {
        id: 'resume',
        label: 'RESUME',
        cardTitle: 'RESUME',
        heading: 'Cloud & DevOps CV (PDF)',
        value: 'CV_Samer_Rayen_Ncib.pdf',
        href: CV_PDF_URL,
        primaryLabel: 'Open PDF',
        icon: 'description',
      },
    ] as ContactTabItem[],
    footerNote: 'Cloud & DevOps · Infrastructure & Full-Stack Engineering.',
    copyright: 'Samer Rayen Ncib · © 2026',
  },
  assetSlots: [
    {
      slot: 'hero-desk.glb',
      type: '3D Model (GLB)',
      status: 'Procedural Active',
      notes: 'Full walnut workbench, walls, posters, cutting mat, Rubik cube, cassette, floppy caddy, and desktop Rolodex.',
    },
    {
      slot: 'macintosh.glb',
      type: '3D Model (GLB)',
      status: 'Procedural Active',
      notes: 'Beige compact Macintosh CRT housing, floppy slot, keyboard, and coiled cord.',
    },
    {
      slot: 'project-previews',
      type: 'Raster Image',
      status: 'Procedural Active',
      notes: 'Code-rendered vector architecture & terminal previews for all five Cloud/DevOps projects.',
    },
    {
      slot: 'poster-workshop.jpg',
      type: 'Raster Image',
      status: 'Generated Studio Asset',
      notes: 'Mounted inside the 3D wall frame behind the Macintosh.',
    },
    {
      slot: 'desk-fallback.jpg',
      type: 'Raster Image',
      status: 'Generated Studio Asset',
      notes: 'Automatic fallback desk illustration if WebGL context is unavailable.',
    },
  ] as AssetSlot[],
};
