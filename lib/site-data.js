import { Workflow, ShieldCheck, Cloud, Cpu, GitBranch, Boxes, ServerCog, Radar, DatabaseZap, LineChart, Lock, Globe2 } from 'lucide-react'

export const contactInfo = {
  email: 'info@nexplanit.com',
  addressLines: ['1001 S Main Street', 'STE 600', 'Kalispell, MT 59901'],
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
    id: 'archform',
    name: 'ArchForm',
    flag: 'Autonomous Infrastructure Engineering',
    icon: Boxes,
    accent: 'emerald',
    tagline: 'Autonomous Multi-Agent Infrastructure Engineering',
    pitch:
      'Stop spending weeks manually writing cloud scripts. ArchForm turns your architectural requirements into verified, production-ready, multi-cloud deployments in less than 3 minutes using a continuous pipeline of four specialized, autonomous AI agents.',
    appUrl: 'https://arch.nexplan.io',
    docsUrl: 'https://arch.nexplan.io',
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MTJ8MHwxfHNlYXJjaHw0fHxjb2RlJTIwdGVybWluYWx8ZW58MHx8fGJsdWV8MTc4MzI0NzA2MXww&ixlib=rb-4.1.0&q=85',
    imageAlt:
      'ArchForm autonomous AI agents generating multi-cloud Terraform Infrastructure-as-Code on screen for AWS, Azure and GCP deployments',
    audiences: ['DevOps Engineers', 'Cloud Architects', 'Platform Teams', 'CTOs'],
    features: [
      {
        title: 'Greenfield Blueprinting',
        desc: 'Kickstart pristine, zero-overhead cloud spaces perfectly matched to modern backend configurations.',
      },
      {
        title: 'Predictive Spend Modeling',
        desc: 'Real-time side-by-side cost projections across AWS, Azure, and GCP before provisioning a single server.',
      },
      {
        title: 'Automated Guardrails',
        desc: 'Isolate single points of failure and eliminate wildcard network permissions dynamically during compilation.',
      },
      {
        title: 'Seamless Code Handoff',
        desc: 'Instantly export pristine ZIP asset packages or push directly to your secure corporate GitHub repository.',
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
