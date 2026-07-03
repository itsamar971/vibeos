/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// General Startup Stage Types
export type StartupStage = 'Idea' | 'Validation' | 'MVP' | 'Revenue' | 'Fundraising';

// User / Account Profile
export interface FounderProfile {
  name: string;
  email: string;
  linkedin: string;
  resumeFile?: string;
  bio: string;
}

export interface StartupProfile {
  id: string;
  name: string;
  description: string;
  industry: string;
  country: string;
  stage: StartupStage;
  teamSize: number;
  currentRevenue: string;
  fundingRaised: string;
  targetFunding: string;
}

// AI Startup Validation Metrics
export interface ValidationMetric {
  marketResearch: {
    marketSize: string;
    growthTrends: string;
    industryOverview: string;
  };
  competitors: Array<{
    name: string;
    type: 'Direct' | 'Indirect';
    fundingStage: string;
    pricingModel: string;
    notes: string;
  }>;
  customerPersona: {
    idealProfile: string;
    painPoints: string[];
    buyingBehavior: string;
  };
  scores: {
    demand: number;
    competition: number;
    scalability: number;
    revenuePotential: number;
    overall: number; // 0-100 average/weighted
  };
  recommendation: string;
}

// AI Build Plan Metrics
export interface BuildPlan {
  startupType: 'SaaS' | 'AI Startup' | 'Marketplace' | 'Mobile App';
  description: string;
  recommendedStack: {
    frontend: string;
    backend: string;
    database: string;
    hosting: string;
    aiProvider?: string;
    justification: string;
  };
  phases: Array<{
    name: string; // "MVP", "Growth Features", "Scale Features"
    features: string[];
    timeline: string;
  }>;
  costEstimator: {
    developmentHours: number;
    hostingMonthly: string;
    aiApiMonthly: string;
    notes: string;
  };
}

// Roadmap Task Sub-Task
export interface SubTask {
  id: string;
  title: string;
  status: 'Pending' | 'Completed';
}

// External Asset/Link attached by founder
export interface ExternalLink {
  id: string;
  title: string;
  url: string;
}

// Roadmap Task
export interface RoadmapTask {
  id: string;
  week: number;
  title: string;
  description: string;
  status: 'Pending' | 'Completed';
  completedAt?: string; // ISO timestamp or localized date string when task was completed
  resourceIds?: string[]; // References Resource template/guide
  privateNotes?: string; // Private notes, observations, or links added by founder
  subTasks?: SubTask[]; // Sub-tasks associated with this milestone
  externalLinks?: ExternalLink[]; // User attached assets or links
}

// Resource Library Item
export interface ResourceItem {
  id: string;
  category: 'Legal' | 'Pitch Decks' | 'Guides' | 'Grants' | 'Financial';
  title: string;
  description: string;
  contentTemplate?: string; // Rich text template markdown
  downloadLabel?: string;
}

// Funding Scheme
export interface FundingOpportunity {
  id: string;
  name: string;
  category: 'Incubator' | 'Accelerator' | 'Government Program' | 'Grant' | 'Fellowship';
  sectorTags: string[];
  stageTags: StartupStage[];
  geography: string;
  deadline: string;
  equityTerms: string;
  applicationLink: string;
  lastVerifiedDate: string;
  eligibilityCriteria: string[];
  description: string;
}

// Application Tracker Status
export type ApplicationStatus = 'Applied' | 'Under Review' | 'Accepted' | 'Rejected';

export interface ApplicationRecord {
  id: string;
  opportunityId: string;
  notes: string;
  status: ApplicationStatus;
  updatedAt: string;
}

// Investor Profile
export interface InvestorProfile {
  id: string;
  name: string;
  category: 'Angel' | 'Micro-VC' | 'Venture Capital' | 'Family Office';
  stagePreference: StartupStage[];
  geography: string;
  focusAreas: string[];
  averageCheckSize: string;
  recentInvestments: string[];
  fundraisingReadinessRequirement: {
    team: number; // 1-10
    product: number; // 1-10
    market: number; // 1-10
    traction: number; // 1-10
  };
}

// Mentor Profile
export interface MentorProfile {
  id: string;
  name: string;
  image: string;
  industry: string;
  startupStageExpertise: StartupStage[];
  geography: string;
  expertiseTags: string[];
  startupExperience: string;
  availability: 'Available' | 'Fully Booked' | 'Request to Meet';
}

// Relationship Intelligence Matrix
export interface ConnectionNode {
  id: string;
  name: string;
  title: string;
  company: string;
  category: 'Customer' | 'Investor' | 'Mentor' | 'Other Founder';
  linkedinSlug?: string;
  introductionPath: string[]; // e.g. ["You", "Alice (Advisor)", "Target Person"]
}

// Opportunity Radar Update
export interface RadarFeedItem {
  id: string;
  title: string;
  description: string;
  type: 'trending_sector' | 'new_grant' | 'upcoming_hackathon' | 'curated_insight';
  date: string;
}

// Copilot Chat message
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  sources?: Array<{
    title: string;
    category: string;
    link?: string;
  }>;
}

// Persistent user state
export interface PromptOSState {
  founder: FounderProfile;
  startup: StartupProfile;
  roadmap: { [stage in StartupStage]: RoadmapTask[] };
  applications: ApplicationRecord[];
  activeValidation?: ValidationMetric;
  activeBuildPlan?: BuildPlan;
  copilotHistory: ChatMessage[];
}
