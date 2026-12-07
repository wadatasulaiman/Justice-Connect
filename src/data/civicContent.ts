export const APP_IMAGES = {
  heroCivic: '/src/assets/images/sdg16_hero_civic_1796651120899.jpg',
  onboardingPeace: '/src/assets/images/onboarding_peace_dialogue_1796651121582.jpg',
  peaceMediation: '/src/assets/images/peace_conflict_resolution_1796651120883.jpg',
  justiceLibrary: '/src/assets/images/justice_legal_access_1796651121708.jpg',
  communityPlaza: '/src/assets/images/community_peacebuilding_1796651122195.jpg',
} as const;

export interface SdgTarget {
  id: string;
  code: string;
  title: string;
  summary: string;
  citizenAction: string;
}

export const SDG16_TARGETS: SdgTarget[] = [
  {
    id: 'sdg16_1',
    code: 'Target 16.1',
    title: 'Reduce All Forms of Violence',
    summary:
      'Significantly reduce all forms of violence and related death rates everywhere through community safety and prevention.',
    citizenAction: 'Support neighborhood mediation programs and report unsafe civic conditions early.',
  },
  {
    id: 'sdg16_2',
    code: 'Target 16.2',
    title: 'Protect Youth and Vulnerable Groups',
    summary:
      'End abuse, exploitation, trafficking, and all forms of violence against and torture of children and vulnerable citizens.',
    citizenAction: 'Know mandatory safeguarding helplines and connect families to community protection services.',
  },
  {
    id: 'sdg16_3',
    code: 'Target 16.3',
    title: 'Promote Rule of Law & Equal Access to Justice',
    summary:
      'Ensure equal access to justice for all by removing financial, linguistic, and procedural barriers to legal representation.',
    citizenAction: 'Use free legal aid directories and document procedural barriers transparently.',
  },
  {
    id: 'sdg16_5',
    code: 'Target 16.5',
    title: 'Substantially Reduce Corruption and Bribery',
    summary:
      'Strengthen transparency in public procurement, municipal permits, and administrative services in all forms.',
    citizenAction: 'File factual misconduct or bribery reports safely with supporting records.',
  },
  {
    id: 'sdg16_6',
    code: 'Target 16.6',
    title: 'Develop Accountable & Transparent Institutions',
    summary:
      'Build effective, accountable, and transparent public institutions at local, regional, and national levels.',
    citizenAction: 'Attend public budget hearings and request public service performance metrics.',
  },
  {
    id: 'sdg16_7',
    code: 'Target 16.7',
    title: 'Ensure Responsive, Inclusive Decision-Making',
    summary:
      'Guarantee inclusive, participatory, and representative decision-making across every level of civic governance.',
    citizenAction: 'Join local civic assemblies and invite underrepresented neighbors into consultation spaces.',
  },
  {
    id: 'sdg16_10',
    code: 'Target 16.10',
    title: 'Protect Fundamental Freedoms & Public Information',
    summary:
      'Ensure public access to information and protect fundamental freedoms in accordance with international human rights.',
    citizenAction: 'Exercise freedom of information requests and verify civic sources before sharing.',
  },
];

export interface PeaceArticle {
  id: string;
  category: 'Conflict Resolution' | 'Personal Safety' | 'Community Dialogue';
  title: string;
  readTime: string;
  summary: string;
  steps: string[];
}

export const PEACE_ARTICLES: PeaceArticle[] = [
  {
    id: 'peace_deescalation',
    category: 'Conflict Resolution',
    title: 'Five-Step Nonviolent De-Escalation in Public Spaces',
    readTime: '4 min read',
    summary:
      'Practical techniques for lowering tension during neighborhood or workplace disputes while keeping everyone physically and emotionally safe.',
    steps: [
      'Pause and regulate your breathing before responding so your tone stays calm and steady.',
      'Maintain an open, non-threatening posture at a respectful distance of at least two arm lengths.',
      'Use neutral, observational language instead of accusations ("I noticed..." rather than "You always...").',
      'Acknowledge the other person’s immediate concern to show they are heard without conceding safety.',
      'Offer a clear, low-stakes next step or invite a neutral community mediator when tension remains high.',
    ],
  },
  {
    id: 'peace_mediation_circle',
    category: 'Community Dialogue',
    title: 'Organizing a Restorative Neighborhood Listening Circle',
    readTime: '5 min read',
    summary:
      'How civic groups can structure restorative conversations that rebuild trust after local disagreements or service breakdowns.',
    steps: [
      'Agree upfront on shared ground rules: one speaker at a time, confidentiality, and focus on impact.',
      'Seat participants in an equal circle without head tables or hierarchical barriers.',
      'Ask three guiding questions: What happened? Who was affected? What repairs trust moving forward?',
      'Document agreed commitments clearly and schedule a 30-day community check-in.',
    ],
  },
  {
    id: 'peace_personal_safety',
    category: 'Personal Safety',
    title: 'Safety Preparedness & Witness Documentation Protocol',
    readTime: '3 min read',
    summary:
      'Essential safety practices when observing or experiencing civic harassment, intimidation, or unsafe public enforcement.',
    steps: [
      'Prioritize personal and bystander physical safety first; step back to a well-lit public vantage point.',
      'Record objective facts promptly: date, time, location, badge or office identifiers, and witness contacts.',
      'Back up written notes and media safely and share with a trusted legal clinic or advocate.',
      'Avoid posting unverified personal data publicly while formal accountability channels are active.',
    ],
  },
  {
    id: 'peace_digital_resilience',
    category: 'Personal Safety',
    title: 'Protecting Civic Advocates Against Online Harassment',
    readTime: '4 min read',
    summary:
      'Actionable digital hygiene for community organizers, whistleblowers, and human rights volunteers.',
    steps: [
      'Enable two-factor authentication on every email and civic communication account.',
      'Keep private contact numbers separated from public organizing flyers and social profiles.',
      'Preserve screenshots with full timestamps and URLs before blocking abusive accounts.',
    ],
  },
];

export interface JusticeResourceItem {
  id: string;
  category: 'Human Rights' | 'Legal Awareness' | 'Access to Justice' | 'Support Helplines';
  title: string;
  organization: string;
  summary: string;
  guidance: string[];
  contactLabel: string;
  contactValue: string;
}

export const JUSTICE_RESOURCES: JusticeResourceItem[] = [
  {
    id: 'res_udhr_rights',
    category: 'Human Rights',
    title: 'Core Civil & Human Rights Reference Guide',
    organization: 'Civic Rights Consortium',
    summary:
      'Plain-language summary of equality before the law, freedom from discrimination, due process, and peaceful assembly protections.',
    guidance: [
      'Everyone has the right to equal protection of the law without discrimination based on origin, gender, religion, or status.',
      'You have the right to clear written notice of any administrative decision affecting housing, employment, or public benefits.',
      'Peaceful assembly and petitioning public officials are protected civic freedoms.',
    ],
    contactLabel: 'Rights Information Desk',
    contactValue: 'rights-desk@justiceconnect.org',
  },
  {
    id: 'res_legal_aid',
    category: 'Access to Justice',
    title: 'Free & Sliding-Scale Community Legal Aid Clinics',
    organization: 'Public Justice Access Network',
    summary:
      'Walk-in and virtual intake clinics providing civil legal guidance on housing, wage theft, family protection, and documentation.',
    guidance: [
      'Bring any contracts, written notices, or correspondence organized chronologically.',
      'Request an interpreter ahead of your appointment if you prefer services in another language.',
      'Ask for a written intake reference number so follow-up attorneys can review your case seamlessly.',
    ],
    contactLabel: 'Legal Intake Hotline',
    contactValue: '+1 (800) 555-0148',
  },
  {
    id: 'res_anti_corruption',
    category: 'Legal Awareness',
    title: 'Whistleblower & Public Integrity Protection',
    organization: 'Transparency & Accountability Office',
    summary:
      'Step-by-step guidance on safely reporting municipal bribery, procurement fraud, or abuse of public office.',
    guidance: [
      'Keep copies of receipts, official correspondence, or tender IDs separate from workplace devices.',
      'Report factual timelines without speculation to preserve investigative credibility.',
      'Know your statutory protection against workplace retaliation when reporting in good faith.',
    ],
    contactLabel: 'Integrity Reporting Line',
    contactValue: '+1 (800) 555-0192',
  },
  {
    id: 'res_support_helpline',
    category: 'Support Helplines',
    title: '24/7 Victim Support & Crisis Advocacy Center',
    organization: 'Safe Harbor Civic Alliance',
    summary:
      'Confidential trauma-informed counseling, emergency shelter referrals, and court accompaniment for survivors of violence or discrimination.',
    guidance: [
      'Available 24 hours a day with confidential multilingual advocates.',
      'No documentation or legal status proof is required to receive crisis safety planning.',
    ],
    contactLabel: '24/7 Support Line',
    contactValue: '+1 (800) 555-0175',
  },
];

export interface CuratedInitiative {
  id: string;
  topic: 'Peacebuilding Activity' | 'Educational Discussion' | 'Community Initiative';
  title: string;
  organizer: string;
  dateLabel: string;
  location: string;
  summary: string;
}

export const CURATED_INITIATIVES: CuratedInitiative[] = [
  {
    id: 'curated_init_1',
    topic: 'Peacebuilding Activity',
    title: 'Civic Mediation & Youth Dialogue Workshop',
    organizer: 'Metro Peacebuilding Network',
    dateLabel: 'Saturdays · 10:00 AM',
    location: 'Central Civic Library Hall',
    summary:
      'Interactive peer-mediation training equipping residents and students with practical nonviolent communication tools.',
  },
  {
    id: 'curated_init_2',
    topic: 'Educational Discussion',
    title: 'Know Your Rights: Municipal Transparency & Open Budgets',
    organizer: 'Open Governance Forum',
    dateLabel: 'Wednesdays · 6:00 PM',
    location: 'District 4 Community Center & Online',
    summary:
      'Guided civic roundtable on reading city budget allocations, submitting public records requests, and tracking SDG 16 indicators.',
  },
  {
    id: 'curated_init_3',
    topic: 'Community Initiative',
    title: 'Neighborhood Legal Literacy & Translation Drive',
    organizer: 'Access to Justice Volunteers',
    dateLabel: 'Monthly · First Sunday',
    location: 'Eastside Public Plaza',
    summary:
      'Volunteers and pro bono paralegals help translate tenant, worker, and small-claims guides into neighborhood languages.',
  },
];
