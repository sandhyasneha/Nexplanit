import { Workflow, ShieldCheck, Cloud, Cpu, GitBranch, Boxes, ServerCog, Radar, DatabaseZap, LineChart, Lock, Globe2 } from 'lucide-react'

export const contactInfo = {
  email: 'info@nexplanit.com',
  addressLines: ['2518 Frontera Rd', 'McAllen, TX 78504'],
  company: 'Nexplan IT LLC',
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
]

export const socialLinks = [
  { name: 'X (Twitter)', key: 'x', href: 'https://x.com/Nexplanit_' },
  { name: 'YouTube', key: 'youtube', href: 'https://www.youtube.com/@Nexplanit' },
  { name: 'Facebook', key: 'facebook', href: 'https://www.facebook.com/profile.php?id=61590702537193' },
  { name: 'Instagram', key: 'instagram', href: 'https://www.instagram.com/nexplanit/' },
]

export const products = [
  {
    id: 'nexplan',
    name: 'NexPlan',
    flag: 'Flagship Product',
    icon: Workflow,
    accent: 'blue',
    tagline: 'AI Automated Program Governance Meets Agile Velocity',
    pitch:
      'An AI-driven, PMP compliant Agile project management platform. NexPlan bridges the gap between rigid enterprise PMP frameworks (Initiation, Planning, Monitoring & Controlling, Closing) and highly flexible Kanban and Scrum workflows.',
    appUrl: 'https://nexplan.io',
    docsUrl: 'https://docs.nexplan.io',
    image: 'https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg',
    imageAlt:
      'PMP compliant Kanban board and enterprise project management lifecycle automation dashboard in NexPlan',
    audiences: ['Corporate PMOs', 'Program Directors', 'Agile Delivery Leads', 'Enterprise CTOs'],
    features: [
      {
        title: 'PMP Compliant Kanban Board',
        desc: 'Map enterprise PMP process groups directly onto living Kanban and Scrum boards without losing governance traceability.',
      },
      {
        title: 'Project Initiation to Closing Workflow Tracking',
        desc: 'Track every phase from initiation to planning, monitoring & controlling, and closing with full audit history.',
      },
      {
        title: 'AI Automated Program Governance',
        desc: 'Predictive risk scoring, automated status rollups, and AI generated executive summaries across portfolios.',
      },
      {
        title: 'Enterprise Lifecycle Automation',
        desc: 'Automate gate approvals, compliance checkpoints, and resource allocation across the full project lifecycle.',
      },
    ],
  },
  {
    id: 'network-drift',
    name: 'Network Drift',
    flag: 'Infrastructure Assurance',
    icon: Radar,
    accent: 'emerald',
    tagline: 'Automated Network Drift Detection & Configuration Compliance',
    pitch:
      'Automated continuous enterprise network configuration and real-time state monitoring. Network Drift instantly detects, flags, and alerts engineers about configuration drift, unauthorized firewall adjustments, and compliance violations across core infrastructure.',
    appUrl: 'https://nexplan.io',
    docsUrl: 'https://docs.nexplan.io',
    image: 'https://images.pexels.com/photos/17489157/pexels-photo-17489157.jpeg',
    imageAlt:
      'Real-time infrastructure configuration monitoring and automated network drift detection across server racks',
    audiences: ['Network Engineers', 'SecOps Teams', 'Compliance Officers', 'Infrastructure Leads'],
    features: [
      {
        title: 'Automated Network Drift Detection',
        desc: 'Continuously baseline device configs and instantly surface any deviation from the approved golden state.',
      },
      {
        title: 'Prevent Firewall Configuration Drift',
        desc: 'Detect unauthorized firewall and ACL adjustments in real time and alert engineers before exposure widens.',
      },
      {
        title: 'Network State Compliance Software',
        desc: 'Continuous compliance scoring mapped to ISO 27001, SOC 2, PCI-DSS, and internal hardening standards.',
      },
      {
        title: 'Real-Time Configuration Monitoring',
        desc: 'Live telemetry across routers, switches, and firewalls with instant rollback to known-good snapshots.',
      },
    ],
  },
  {
    id: 'cross-cloud',
    name: 'Cross-Cloud Replication',
    flag: 'Resilience Platform',
    icon: DatabaseZap,
    accent: 'sky',
    tagline: 'Zero Downtime Multi-Cloud Disaster Recovery',
    pitch:
      'High-availability, zero-downtime automated cloud migration and multi-region failover. The Enterprise Cross-Cloud Replication Platform synchronizes active database clusters and block storage seamlessly across AWS, Azure, Google Cloud, and localized environments to ensure 99.999% disaster recovery readiness.',
    appUrl: 'https://nexplan.io',
    docsUrl: 'https://docs.nexplan.io',
    image: 'https://images.pexels.com/photos/37730211/pexels-photo-37730211.jpeg',
    imageAlt:
      'Enterprise cross-cloud replication platform delivering multi-cloud disaster recovery across secure data centers',
    audiences: ['Cloud Architects', 'SRE Teams', 'CIOs', 'Disaster Recovery Planners'],
    features: [
      {
        title: 'Live Database Replication AWS Azure GCP',
        desc: 'Synchronize active database clusters in near real time across AWS, Azure, Google Cloud, and on-prem.',
      },
      {
        title: 'Zero Downtime Cloud Migration',
        desc: 'Automated cutover and rollback orchestration that migrates workloads without service interruption.',
      },
      {
        title: 'Multi-Cloud Disaster Recovery',
        desc: 'Automated multi-region failover engineered for 99.999% disaster recovery readiness.',
      },
      {
        title: 'Block Storage Synchronization',
        desc: 'Continuous block storage replication with integrity validation across heterogeneous cloud providers.',
      },
    ],
  },
]

export const competencies = [
  {
    icon: Cloud,
    title: 'Cloud Architecture Consulting',
    desc: 'Enterprise IT solutions for landing zones, well-architected reviews, and cost-optimized multi-cloud design across AWS, Azure, and GCP.',
  },
  {
    icon: GitBranch,
    title: 'DevSecOps Pipelines',
    desc: 'Secure-by-default CI/CD pipelines with automated policy gates, SBOM scanning, and infrastructure-as-code governance.',
  },
  {
    icon: Boxes,
    title: 'Systems Integration',
    desc: 'B2B software consulting that unifies fragmented enterprise systems into resilient, observable, API-first platforms.',
  },
  {
    icon: Cpu,
    title: 'AI-Driven Governance',
    desc: 'Corporate software engineering firm expertise applied to AI automated program governance and predictive delivery analytics.',
  },
]

export const services = [
  {
    icon: ShieldCheck,
    title: 'SLA-Backed IT Consultancy',
    desc: 'Contractually guaranteed response and resolution SLAs from a trusted IT service infrastructure vendor, with named architects for every engagement.',
    points: ['24/7 enterprise support tiers', 'Dedicated solution architects', 'Quarterly governance reviews'],
  },
  {
    icon: LineChart,
    title: 'Cloud Optimization Audits',
    desc: 'Deep cloud optimization audits that cut spend, eliminate idle capacity, and harden workloads against failure across multi-cloud estates.',
    points: ['FinOps cost modeling', 'Well-Architected reviews', 'Right-sizing automation'],
  },
  {
    icon: Lock,
    title: 'Network Compliance',
    desc: 'Continuous network state compliance software and audits that prevent firewall configuration drift and keep you audit-ready year round.',
    points: ['ISO 27001 & SOC 2 alignment', 'Real-time drift detection', 'Automated evidence collection'],
  },
  {
    icon: ServerCog,
    title: 'Custom Software Engineering',
    desc: 'Corporate software engineering firm building bespoke enterprise platforms, internal tooling, and AI-driven automation at scale.',
    points: ['Cloud-native architecture', 'AI & data engineering', 'Long-term product partnership'],
  },
]

export const certifications = ['ISO 27001 Certified', 'SOC 2 Type II Compliant', 'GDPR Ready', 'PCI-DSS Aligned', 'HIPAA Capable', 'NIST CSF Aligned']

export const stats = [
  { value: '99.999%', label: 'Disaster Recovery Readiness' },
  { value: '4', label: 'Hyperscale Clouds Supported' },
  { value: '24/7', label: 'SLA-Backed Enterprise Support' },
  { value: '100%', label: 'PMP Lifecycle Coverage' },
]

export const globalIcon = Globe2
