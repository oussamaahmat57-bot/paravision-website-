export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Problem', path: '/problem' },
  { label: 'Solution', path: '/solution' },
  { label: 'Technology', path: '/technology' },
  { label: 'Impact', path: '/impact' },
  { label: 'Team', path: '/team' },
  { label: 'Research', path: '/research' },
];

export const BRAND = {
  name: 'ParaVision',
  tagline: 'Smarter Diagnostics. Healthier Communities.',
  heroHeadline: 'Transforming Microscopy Into Intelligent Diagnostics.',
  heroDescription:
    'ParaVision combines artificial intelligence and digital microscopy to support faster, accessible, and intelligent detection of malaria and intestinal parasites.',
  mission:
    'To make intelligent diagnostic technology more accessible by combining AI and digital microscopy to support healthcare professionals in identifying parasitic diseases.',
  vision:
    'To contribute to a future where advanced diagnostic technologies are accessible, reliable, and available to healthcare communities regardless of their geographical or economic circumstances.',
};

export interface VerifiedStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  source: string;
  sourceUrl: string;
}

export const VERIFIED_STATS: VerifiedStat[] = [
  {
    id: 'malaria-cases',
    value: '287M',
    label: 'Estimated Global Malaria Cases',
    detail: 'Across 80 endemic countries in 2025, with 94% of cases occurring in the WHO African Region.',
    source: 'WHO World Malaria Report (2025 data)',
    sourceUrl: 'https://www.who.int/teams/global-malaria-programme/reports',
  },
  {
    id: 'malaria-deaths',
    value: '634K',
    label: 'Estimated Global Malaria Deaths',
    detail: 'Children under age 5 account for approximately 73% of all global malaria deaths.',
    source: 'WHO World Malaria Report (2025 data)',
    sourceUrl: 'https://www.who.int/teams/global-malaria-programme/reports',
  },
  {
    id: 'sth-burden',
    value: '1.5B',
    label: 'People Affected by Intestinal Helminths',
    detail: 'Roughly 24% of the global population is infected with soil-transmitted helminths, heavily concentrated in underserved regions.',
    source: 'WHO Soil-Transmitted Helminth Fact Sheet',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/soil-transmitted-helminth-infections',
  },
  {
    id: 'workforce-density',
    value: '1.55',
    label: 'Health Workers per 1,000 in Africa',
    detail: 'Core health worker density in the WHO African Region vs. the 4.45 per 1,000 WHO threshold required for UHC.',
    source: 'WHO Regional Office for Africa',
    sourceUrl: 'https://www.afro.who.int/',
  },
];

export const MALARIA_REGIONAL_DATA = [
  { region: 'WHO African Region', casesPct: 94, deathsPct: 95 },
  { region: 'All Other Regions Combined', casesPct: 6, deathsPct: 5 },
];

export const WORKFORCE_THRESHOLD_DATA = [
  { metric: 'African Region Avg.', density: 1.55, fill: '#0066CC' },
  { metric: 'WHO UHC Threshold', density: 4.45, fill: '#0A1628' },
];

export interface ProblemChallenge {
  id: string;
  title: string;
  summary: string;
  details: string[];
  icon: 'building' | 'users' | 'microscope' | 'clock' | 'scale';
}

export const PROBLEM_CHALLENGES: ProblemChallenge[] = [
  {
    id: 'access',
    title: 'Limited Access to Diagnostic Facilities',
    summary:
      'Many rural clinics and primary healthcare centres operate without fully equipped parasitology laboratories or stable infrastructure.',
    details: [
      'Patients frequently travel long distances for confirmatory testing',
      'Limited power reliability and intermittent internet connectivity constrain cloud-only tools',
      'High upfront costs hinder procurement of automated laboratory analysers',
    ],
    icon: 'building',
  },
  {
    id: 'personnel',
    title: 'Shortages of Trained Laboratory Personnel',
    summary:
      'Accurate microscopy depends on skilled specialists, yet laboratory personnel comprise roughly 10% of Africa’s established health workforce.',
    details: [
      'Regional core health worker density remains below the WHO threshold of 4.45 per 1,000 people',
      'Sub-regional training imbalances leave peripheral facilities severely understaffed',
      'High patient-to-microscopist ratios increase fatigue and cognitive load',
    ],
    icon: 'users',
  },
  {
    id: 'manual',
    title: 'Dependence on Manual Microscopy',
    summary:
      'Conventional brightfield smear inspection is labour-intensive, requiring sustained concentration across dozens of optical fields per sample.',
    details: [
      'Inter-observer variability can arise when screening low-density infections',
      'Morphological similarity among parasite species demands ongoing specialist expertise',
      'Standardised documentation and longitudinal slide review remain difficult to maintain',
    ],
    icon: 'microscope',
  },
  {
    id: 'delays',
    title: 'Diagnostic Delays',
    summary:
      'Bottlenecks in sample transport, manual slide reading, and specialist escalation delay timely clinical confirmation.',
    details: [
      'Delays can prompt empirical treatment before laboratory confirmation',
      'Unnecessary antimalarial or antimicrobial use elevates risk of resistance',
      'Slower turnaround weakens community-level outbreak and surveillance response',
    ],
    icon: 'clock',
  },
  {
    id: 'equity',
    title: 'Unequal Access to Healthcare Technology',
    summary:
      'Modern digital pathology and AI-assisted diagnostic platforms are largely concentrated in well-resourced urban and international hospitals.',
    details: [
      'Hardware licensing and bandwidth requirements exclude low-resource clinics',
      'Insufficient local datasets risk reduced model generalisability across regional settings',
      'Communities carrying the highest parasitic disease burden often receive the fewest diagnostic tools',
    ],
    icon: 'scale',
  },
];

export type CapabilityStatus = 'Core Architecture' | 'In Development' | 'Target Capability';

export interface SolutionCapability {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  status: CapabilityStatus;
  icon: 'scan' | 'bug' | 'camera' | 'cpu' | 'clipboard' | 'wifiOff';
}

export const SOLUTION_CAPABILITIES: SolutionCapability[] = [
  {
    id: 'malaria-detection',
    number: '01',
    title: 'AI-Powered Malaria Parasite Detection',
    description:
      'Computer vision models designed to analyse blood smear micrographs and flag candidate Plasmodium-infected erythrocytes for clinician review.',
    detail:
      'Built to assist microscopists during high-volume screening by highlighting regions of interest rather than issuing autonomous diagnoses.',
    status: 'In Development',
    icon: 'scan',
  },
  {
    id: 'intestinal-id',
    number: '02',
    title: 'Intestinal Parasite Identification',
    description:
      'Multi-class optical recognition architecture targeting common soil-transmitted helminth eggs and intestinal parasite morphologies.',
    detail:
      'Designed around WHO-priority intestinal parasites including roundworm, whipworm, and hookworm structures in stool microscopy imagery.',
    status: 'In Development',
    icon: 'bug',
  },
  {
    id: 'digital-microscopy',
    number: '03',
    title: 'Digital Microscopy & Image Processing',
    description:
      'Standardised optical image capture paired with pre-processing pipelines that address illumination variance, contrast, and focus normalisation.',
    detail:
      'Transforms analogue slide workflows into structured digital datasets suitable for reproducible analysis and retrospective audit.',
    status: 'Core Architecture',
    icon: 'camera',
  },
  {
    id: 'intelligent-analysis',
    number: '04',
    title: 'Intelligent Microscopic Image Analysis',
    description:
      'Deep learning inference engineered to identify subtle morphological patterns across multiple high-magnification fields of view.',
    detail:
      'Structured to support batch slide inspection and consistent visual flagging to help mitigate fatigue-related oversight.',
    status: 'Core Architecture',
    icon: 'cpu',
  },
  {
    id: 'diagnostic-support',
    number: '05',
    title: 'Diagnostic Support & Result Generation',
    description:
      'Intuitive review interface displaying annotated micrographs, candidate detections, and structured summary reports for qualified professionals.',
    detail:
      'Keeps trained healthcare personnel firmly in the decision loop with visual evidence alongside every model output.',
    status: 'In Development',
    icon: 'clipboard',
  },
  {
    id: 'offline-operation',
    number: '06',
    title: 'Potential Offline Operation',
    description:
      'Edge-first architectural design targeting local on-device inference to remain functional in rural and low-connectivity clinics.',
    detail:
      'Reduces dependence on continuous broadband access while preserving local patient data stewardship during field operation.',
    status: 'Target Capability',
    icon: 'wifiOff',
  },
];

export interface WorkflowStep {
  step: string;
  label: string;
  title: string;
  description: string;
  technicalNote: string;
  icon: 'flask' | 'microscope' | 'brain' | 'fileCheck';
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    label: 'Step 01',
    title: 'Sample Preparation',
    description:
      'Prepare the biological sample—such as a stained blood smear or parasitology slide—following standard laboratory microscopy protocols.',
    technicalNote: 'Compatible with established clinical staining and slide handling workflows.',
    icon: 'flask',
  },
  {
    step: '02',
    label: 'Step 02',
    title: 'Digital Microscopy',
    description:
      'Capture microscopic images across fields of view using a digital microscopy optical system and standardised imaging sensor.',
    technicalNote: 'Produces structured digital frames ready for illumination and quality checks.',
    icon: 'microscope',
  },
  {
    step: '03',
    label: 'Step 03',
    title: 'AI-Powered Analysis',
    description:
      'Process and analyse the microscopic images using computer vision and deep learning pipelines designed for edge inference.',
    technicalNote: 'Evaluates candidate cellular and morphological structures against trained models.',
    icon: 'brain',
  },
  {
    step: '04',
    label: 'Step 04',
    title: 'Diagnostic Support',
    description:
      'Present annotated visual findings and structured summary reports through an intuitive interface for healthcare professionals.',
    technicalNote: 'Supports—never replaces—clinical judgement and confirmatory sign-off.',
    icon: 'fileCheck',
  },
];

export interface TechItem {
  id: string;
  name: string;
  category: 'Edge Hardware' | 'AI Framework' | 'Cloud & Training' | 'Operating System' | 'Core Science';
  roleInArchitecture: string;
  description: string;
  statusNote: string;
}

export const TECHNOLOGY_STACK: TechItem[] = [
  {
    id: 'ascend-310b4',
    name: 'Huawei Ascend 310B4',
    category: 'Edge Hardware',
    roleInArchitecture: 'Target Edge AI Inference Accelerator',
    description:
      'Compact, power-efficient AI processor designed for low-latency neural network inference at the network edge without requiring data-centre GPUs.',
    statusNote: 'Architecture & prototype integration',
  },
  {
    id: 'orange-pi-aipro',
    name: 'Orange Pi AIPro',
    category: 'Edge Hardware',
    roleInArchitecture: 'Embedded Edge Compute Platform',
    description:
      'Developer-oriented edge AI single-board computing platform powered by Ascend silicon, serving as the compact compute host for prototype optical analysis.',
    statusNote: 'Prototype development platform',
  },
  {
    id: 'mindspore',
    name: 'MindSpore',
    category: 'AI Framework',
    roleInArchitecture: 'Deep Learning Training & Inference Framework',
    description:
      'Open-source AI framework enabling unified model development, optimisation, and deployment pathways between cloud training and Ascend edge hardware.',
    statusNote: 'Core AI software stack',
  },
  {
    id: 'modelarts',
    name: 'Huawei ModelArts',
    category: 'Cloud & Training',
    roleInArchitecture: 'AI Model Development & Training Environment',
    description:
      'Managed machine learning platform supporting dataset preparation, iterative model training, hyperparameter tuning, and experiment management.',
    statusNote: 'Development & training workflow',
  },
  {
    id: 'openeuler',
    name: 'openEuler',
    category: 'Operating System',
    roleInArchitecture: 'Linux Operating System Foundation',
    description:
      'Enterprise-grade open-source operating system tailored for digital infrastructure and embedded edge compute environments with stability and security focus.',
    statusNote: 'Target system OS environment',
  },
  {
    id: 'computer-vision',
    name: 'Computer Vision',
    category: 'Core Science',
    roleInArchitecture: 'Image Pre-Processing & Object Detection',
    description:
      'Algorithmic pipeline for micrograph normalisation, cellular segmentation, candidate localisation, and morphological feature extraction.',
    statusNote: 'Active R&D focus',
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    category: 'Core Science',
    roleInArchitecture: 'Pattern Recognition & Classification',
    description:
      'Convolutional and modern neural architectures trained to distinguish subtle parasitic features from background staining artefacts and debris.',
    statusNote: 'Ongoing evaluation & refinement',
  },
  {
    id: 'digital-microscopy',
    name: 'Digital Microscopy',
    category: 'Core Science',
    roleInArchitecture: 'Optical Image Acquisition Layer',
    description:
      'Precision imaging layer converting brightfield optical views into consistent digital micrographs suitable for repeatable computational review.',
    statusNote: 'Core hardware interface',
  },
];

export interface Achievement {
  id: string;
  tier: 'Global' | 'Regional' | 'National';
  title: string;
  subtitle: string;
  organization: string;
  description: string;
  highlight: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'global-grand-prize',
    tier: 'Global',
    title: 'Global Grand Prize',
    subtitle: 'Innovation Track',
    organization: 'Huawei ICT Competition Global Finals',
    description:
      'Recognised at the 10th Huawei ICT Competition Global Finals in Shenzhen among student innovation teams representing more than 100 countries and regions.',
    highlight: 'Top Global Honour',
  },
  {
    id: 'africa-regional',
    tier: 'Regional',
    title: 'Second Place',
    subtitle: 'Africa Regional Finals',
    organization: 'Huawei ICT Competition — Sub-Saharan Africa',
    description:
      'Awarded Second Place across the Africa Regional stage for demonstrating practical AI-powered digital microscopy designed for underserved healthcare contexts.',
    highlight: 'Continental Recognition',
  },
  {
    id: 'nigeria-national',
    tier: 'National',
    title: 'First Place',
    subtitle: 'Nigeria National Finals',
    organization: 'Huawei ICT Competition — Nigeria',
    description:
      'Earned First Place nationally in Nigeria, advancing to represent the country at the regional and global finals with the ParaVision diagnostic-support concept.',
    highlight: 'National Winner',
  },
];

export interface RoadmapCard {
  id: string;
  title: string;
  status: 'Placeholder — Pending Verification' | 'In Planning' | 'Open for Collaboration';
  description: string;
  placeholderNote: string;
}

export const IMPACT_SECTIONS: RoadmapCard[] = [
  {
    id: 'research-progress',
    title: 'Research Progress',
    status: 'In Planning',
    description:
      'Structured milestones covering dataset curation protocols, optical calibration standards, and iterative computer vision architecture refinement.',
    placeholderNote: 'Milestone updates and technical reports will be published as completed.',
  },
  {
    id: 'model-performance',
    title: 'Model Performance Benchmarks',
    status: 'Placeholder — Pending Verification',
    description:
      'Peer-reviewed sensitivity, specificity, and cross-site generalisation metrics will only be published following formal independent evaluation.',
    placeholderNote: 'No unverified accuracy figures are published on this site.',
  },
  {
    id: 'healthcare-impact',
    title: 'Healthcare Impact Metrics',
    status: 'Placeholder — Pending Verification',
    description:
      'Intended impact tracking includes clinic throughput observations, microscopist feedback, and diagnostic turnaround studies in pilot settings.',
    placeholderNote: 'Field deployment metrics will be shared upon ethical approval and study completion.',
  },
  {
    id: 'partnerships',
    title: 'Institutional Partnerships',
    status: 'Open for Collaboration',
    description:
      'Dedicated space for collaborating hospitals, medical laboratories, academic institutions, and public health organisations.',
    placeholderNote: '[Partner logos and formal MoU announcements will appear here once confirmed.]',
  },
  {
    id: 'milestones',
    title: 'Future Development Milestones',
    status: 'In Planning',
    description:
      'Key phases include multi-centre dataset expansion, hardware enclosure ergonomics, regulatory pathway scoping, and usability testing with clinicians.',
    placeholderNote: 'Updated quarterly as development progresses.',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: 'Leadership & Founding Team' | 'AI & Machine Learning' | 'Hardware & Embedded Systems' | 'Software Development' | 'Research & Technical Mentors';
  bio: string;
  placeholder: boolean;
  initials: string;
}

export const TEAM_GROUPS = [
  'Leadership & Founding Team',
  'AI & Machine Learning',
  'Hardware & Embedded Systems',
  'Software Development',
  'Research & Technical Mentors',
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'lead-1',
    name: '[Team Lead Name — Placeholder]',
    role: 'Project Lead & Co-Founder',
    group: 'Leadership & Founding Team',
    bio: 'Leads ParaVision’s overall vision, product direction, and international competition representation. Full biography pending publication approval.',
    placeholder: true,
    initials: 'PL',
  },
  {
    id: 'lead-2',
    name: '[Co-Founder Name — Placeholder]',
    role: 'Co-Founder & Research Coordinator',
    group: 'Leadership & Founding Team',
    bio: 'Coordinates clinical problem framing, research documentation, and stakeholder engagement across healthcare and academic communities.',
    placeholder: true,
    initials: 'CF',
  },
  {
    id: 'ai-1',
    name: '[AI Engineer Name — Placeholder]',
    role: 'Computer Vision & ML Lead',
    group: 'AI & Machine Learning',
    bio: 'Focuses on MindSpore-based object detection pipelines, micrograph pre-processing, and model evaluation protocols for parasitic disease imagery.',
    placeholder: true,
    initials: 'AI',
  },
  {
    id: 'ai-2',
    name: '[ML Contributor Name — Placeholder]',
    role: 'Data & Model Optimisation Contributor',
    group: 'AI & Machine Learning',
    bio: 'Supports dataset curation quality standards, annotation workflows, and model compression for edge deployment research.',
    placeholder: true,
    initials: 'ML',
  },
  {
    id: 'hw-1',
    name: '[Hardware Engineer Name — Placeholder]',
    role: 'Embedded Systems & Edge AI Lead',
    group: 'Hardware & Embedded Systems',
    bio: 'Works on Orange Pi AIPro and Ascend 310B4 integration, optical sensor interfacing, and low-power enclosure concepts.',
    placeholder: true,
    initials: 'HW',
  },
  {
    id: 'sw-1',
    name: '[Software Engineer Name — Placeholder]',
    role: 'Diagnostic Interface & Platform Developer',
    group: 'Software Development',
    bio: 'Develops the clinician-facing diagnostic review interface, local storage workflows, and structured report generation architecture.',
    placeholder: true,
    initials: 'SW',
  },
  {
    id: 'mentor-1',
    name: '[Technical Mentor Name — Placeholder]',
    role: 'Academic & Technical Mentor',
    group: 'Research & Technical Mentors',
    bio: 'Provides strategic guidance on AI architecture, Huawei ecosystem tooling, research methodology, and responsible healthcare innovation.',
    placeholder: true,
    initials: 'TM',
  },
  {
    id: 'mentor-2',
    name: '[Clinical Advisor Name — Placeholder]',
    role: 'Medical Parasitology Advisor (Slot Open)',
    group: 'Research & Technical Mentors',
    bio: 'Advisory role supporting clinical workflow alignment, slide preparation standards, and scientific validation study design.',
    placeholder: true,
    initials: 'CA',
  },
];

export interface ResearchItem {
  id: string;
  category: 'Publication' | 'Technical Documentation' | 'Scientific Validation' | 'Collaboration Brief';
  title: string;
  date: string;
  status: 'Coming Soon' | 'Drafting' | 'Open Call' | 'Planned';
  summary: string;
  authors: string;
}

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'pub-1',
    category: 'Publication',
    title: '[Manuscript Placeholder]: Edge-Deployable Computer Vision for Assisted Parasite Microscopy',
    date: 'Forthcoming',
    status: 'Drafting',
    summary:
      'Planned peer-reviewed publication outlining system design principles, optical acquisition workflows, and responsible human-in-the-loop evaluation.',
    authors: '[Authors to be listed upon submission]',
  },
  {
    id: 'doc-1',
    category: 'Technical Documentation',
    title: 'ParaVision Reference Architecture: From Brightfield Optics to Edge Inference',
    date: 'In Preparation',
    status: 'Coming Soon',
    summary:
      'System engineering blueprint describing image normalisation, MindSpore model serving, and offline-first clinician interface architecture.',
    authors: 'ParaVision Engineering Team',
  },
  {
    id: 'val-1',
    category: 'Scientific Validation',
    title: 'Clinical Evaluation & Ethical Review Framework',
    date: 'Planned Phase',
    status: 'Planned',
    summary:
      'Protocol outline for independent validation against expert manual microscopy across representative endemic clinical settings.',
    authors: '[Principal Investigators — To Be Confirmed]',
  },
  {
    id: 'collab-1',
    category: 'Collaboration Brief',
    title: 'Call for Parasitology & Digital Pathology Research Partners',
    date: 'Active',
    status: 'Open Call',
    summary:
      'Inviting universities, reference laboratories, and global health researchers to collaborate on ethically sourced datasets and usability trials.',
    authors: 'ParaVision Research Partnerships',
  },
];

export const ENQUIRY_TYPES = [
  'General Enquiries',
  'Healthcare Partnerships',
  'Research Collaborations',
  'Technology Partnerships',
  'Institutional Collaborations',
  'Investor Enquiries',
] as const;
