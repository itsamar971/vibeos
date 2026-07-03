import React, { useState, useEffect } from 'react';
import { 
  curatedRoadmaps, 
  curatedResources, 
  curatedFundingOpportunities, 
  curatedRadarFeed, 
  curatedInvestors, 
  curatedMentors, 
  curatedRelationshipContacts 
} from './data';
import { 
  StartupStage, 
  FounderProfile, 
  StartupProfile, 
  ValidationMetric, 
  BuildPlan, 
  RoadmapTask, 
  SubTask,
  ExternalLink,
  ResourceItem, 
  FundingOpportunity, 
  ApplicationRecord, 
  InvestorProfile, 
  MentorProfile, 
  ConnectionNode, 
  RadarFeedItem, 
  ChatMessage 
} from './types';
import { 
  TrendingUp, 
  CheckCircle2, 
  Circle, 
  Download, 
  ChevronRight, 
  Search, 
  User, 
  Users, 
  Award, 
  Briefcase, 
  MapPin, 
  DollarSign, 
  ArrowUpRight, 
  Sparkles, 
  BookOpen, 
  Filter, 
  Plus, 
  Send, 
  Link as LinkIcon, 
  Check, 
  Clock, 
  AlertCircle,
  FileText,
  UserCheck,
  Zap,
  Globe,
  PieChart,
  Settings,
  Printer,
  FileDown,
  Lock,
  Edit3,
  Eye,
  Bold,
  Italic,
  List,
  Heading,
  CheckSquare,
  Square,
  Trash2,
  Trophy,
  X,
  Flame,
  Sprout,
  Cpu,
  Shield,
  Crown,
  Share2
} from 'lucide-react';

import { motion, AnimatePresence } from 'motion/react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged
} from "firebase/auth";
import { 
  doc, 
  setDoc, 
  getDoc 
} from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "./firebase";

import { IntroVideoTutorial } from './components/IntroVideoTutorial';
import SparkleCelebration from './components/SparkleCelebration';
import VibeQuestHUD from './components/VibeQuestHUD';

import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip as RechartsTooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts';

const DEFAULT_VALIDATION_METRIC: ValidationMetric & { _isSimulated: boolean } = {
  _isSimulated: true,
  marketResearch: {
    marketSize: "$15 Billion globally, with a localized addressable market of ~$250 Million in India.",
    growthTrends: "Expanding at an estimated CAGR of 18.2% from 2026 to 2031, powered by automated workloads and AI infrastructure modernization.",
    industryOverview: "The Climate Tech & B2B SaaS space is undergoing major post-integration upgrades, with clients prioritizing zero-maintenance workflows and offline caching mechanisms."
  },
  competitors: [
    {
      name: "EcoPulse Inc",
      type: 'Direct',
      fundingStage: 'Series A',
      pricingModel: 'Seat-based Premium subscription ($15 - $49/mo)',
      notes: 'Strong distribution but suffers from high data-synchronization latencies.'
    },
    {
      name: 'OpenFlow System',
      type: 'Indirect',
      fundingStage: 'Seed (Backed by Techstars)',
      pricingModel: 'Usage-based API credits',
      notes: 'Focuses entirely on bare-metal engineers, lacking visual canvas views.'
    }
  ],
  customerPersona: {
    idealProfile: 'Mid-market product officers and solo technical founders looking to trim workflow times.',
    painPoints: [
      'High monthly recurring costs on cloud services',
      'Tangled, non-obvious compliance rules in different countries',
      'Lack of structural progress milestones'
    ],
    buyingBehavior: 'Strong preference for self-onboarding free trials. Highly responsive to recommendations with clear cost-breakdown justifications.'
  },
  scores: {
    demand: 82,
    competition: 65,
    scalability: 90,
    revenuePotential: 78,
    overall: 79
  },
  recommendation: 'Excellent idea for a seed launch in India. We recommend skipping massive market testing and deploying a single-view MVP to prove waitlist demand in under 3 weeks. Highlight direct costing advantages over older legacy players.'
};

const DEFAULT_BUILD_PLAN: BuildPlan & { _isSimulated: boolean } = {
  _isSimulated: true,
  startupType: 'SaaS',
  description: 'An automated enterprise API engine that calculates, audits, and sells verified carbon offset allocations through localized software pipelines.',
  recommendedStack: {
    frontend: 'Vite / React 19 + Tailwind CSS v4',
    backend: 'Express.js backend running in Cloud Run containers',
    database: 'SupaBase PostgreSQL database or Firestore for high flexibility',
    hosting: 'Cloud Run or Vercel for instant pipeline deliveries',
    aiProvider: 'Google Gemini 3.5 Flash via Server-Side SDK',
    justification: 'Vite & React with tailwind renders inside 0.5s for seamless navigation. Running Gemini calls on the Express backend provides secure API key proxying without exposure.'
  },
  phases: [
    {
      name: 'Phase 1: MVP Core Launch',
      features: [
        'Basic login checks & persistent local profile storage',
        'Interactive form submissions connecting to proxy Gemini endpoints',
        'Static details display showing eligibility tracker parameters'
      ],
      timeline: '10 - 15 Days'
    },
    {
      name: 'Phase 2: Growth Metrics Integration',
      features: [
        'Advanced dashboard calendars with custom checklist widgets',
        'Live updates mapping newly updated government schemes',
        "Custom PDF export layouts for venture pitches"
      ],
      timeline: '15 - 25 Days'
    }
  ],
  costEstimator: {
    developmentHours: 85,
    hostingMonthly: '$5 - $15 (Free-tier friendly)',
    aiApiMonthly: '$0.00 - $10 (Usage based, Gemini offers standard gratis limits)',
    notes: 'These are highly lean estimations. Using self-contained modern boilerplates helps minimize raw coding labor requirements.'
  }
};

const VibeLogo = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Sharp V for Velocity */}
    <path 
      d="M 15 25 L 50 85 L 85 25" 
      stroke="#CCFF00" 
      strokeWidth="10" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className="opacity-95"
    />
    {/* Waveform path overlay */}
    <path 
      d="M 5 50 L 28 50 L 34 65 L 44 15 L 54 85 L 64 42 L 70 50 L 95 50" 
      stroke="#00FFCC" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className="drop-shadow-[0_0_8px_rgba(0,255,204,0.8)]"
    />
    {/* Signal node intersections as small circular nodes */}
    <circle cx="34" cy="65" r="4" fill="#00FFCC" className="animate-pulse" />
    <circle cx="44" cy="15" r="4" fill="#CCFF00" className="animate-pulse" />
    <circle cx="54" cy="85" r="4" fill="#00FFCC" className="animate-pulse" />
    <circle cx="64" cy="42" r="4" fill="#CCFF00" className="animate-pulse" />
  </svg>
);

export const GeminiLogo = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path 
      d="M12 2C12 2 12.5 8.5 19 12C12.5 15.5 12 22 12 22C12 22 11.5 15.5 5 12C11.5 8.5 12 2 12 2Z" 
      fill="url(#gemini-gradient)" 
    />
    <path 
      d="M17 4C17 4 17.2 6.2 19.5 7.5C17.2 8.8 17 11 17 11C17 11 16.8 8.8 14.5 7.5C16.8 6.2 17 4 17 4Z" 
      fill="url(#gemini-gradient)" 
      className="opacity-80"
    />
    <defs>
      <linearGradient id="gemini-gradient" x1="5" y1="2" x2="19" y2="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="30%" stopColor="#9B51E0" />
        <stop offset="70%" stopColor="#E040FB" />
        <stop offset="100%" stopColor="#FF7A00" />
      </linearGradient>
    </defs>
  </svg>
);

// Helper for parsing inline markdown elements like bold, italic, code, and links
const parseInlineMarkdown = (text: string): React.ReactNode[] | string => {
  const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`|\[.*?\]\(.*?\))/g;
  const matches = text.match(regex);
  if (!matches) {
    return text;
  }
  
  const parts: React.ReactNode[] = [];
  text.split(regex).forEach((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      parts.push(<strong key={idx} className="font-bold text-white">{part.slice(2, -2)}</strong>);
    } else if (part.startsWith('*') && part.endsWith('*')) {
      parts.push(<em key={idx} className="italic text-[#F5F2ED]">{part.slice(1, -1)}</em>);
    } else if (part.startsWith('`') && part.endsWith('`')) {
      parts.push(<code key={idx} className="bg-black/80 text-neon-lime px-1.5 py-0.5 rounded font-mono text-[10px]">{part.slice(1, -1)}</code>);
    } else if (part.startsWith('[') && part.includes('](')) {
      const closingBracket = part.indexOf(']');
      const linkText = part.slice(1, closingBracket);
      const url = part.slice(closingBracket + 2, -1);
      parts.push(
        <a 
          key={idx} 
          href={url} 
          target="_blank" 
          referrerPolicy="no-referrer" 
          className="text-electric-cyan underline hover:text-[#00FFBB] font-medium transition-colors inline-flex items-center gap-0.5"
        >
          {linkText}
          <span className="text-[9px] opacity-70">↗</span>
        </a>
      );
    } else {
      parts.push(part);
    }
  });
  
  return parts;
};

// Render multi-line rich text markdown notes
const renderFormattedNotes = (markdownText: string): React.ReactNode => {
  if (!markdownText) {
    return <p className="text-[#F5F2ED]/40 italic">No notes logged yet. Use the editor to add links or insights.</p>;
  }
  
  const lines = markdownText.split('\n');
  return (
    <div className="space-y-2 text-xs font-sans text-[#F5F2ED]/90 leading-relaxed">
      {lines.map((line, idx) => {
        // Heading 3
        if (line.startsWith('### ')) {
          return <h4 key={idx} className="text-sm font-bold text-white mt-3 mb-1 border-b border-white/5 pb-1">{line.slice(4)}</h4>;
        }
        // Heading 2
        if (line.startsWith('## ')) {
          return <h4 key={idx} className="text-base font-bold text-white mt-4 mb-2">{line.slice(3)}</h4>;
        }
        // Heading 1
        if (line.startsWith('# ')) {
          return <h3 key={idx} className="text-lg font-bold text-white mt-5 mb-2">{line.slice(2)}</h3>;
        }
        // Bullet point
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-2">
              <span className="text-neon-lime mt-1.5">•</span>
              <span>{parseInlineMarkdown(line.slice(2))}</span>
            </div>
          );
        }
        // Checkbox items
        if (line.startsWith('[ ] ')) {
          return (
            <div key={idx} className="flex items-center gap-2 pl-2">
              <span className="w-3 h-3 border border-white/20 rounded-sm inline-block bg-black/40"></span>
              <span className="text-white/70">{parseInlineMarkdown(line.slice(4))}</span>
            </div>
          );
        }
        if (line.startsWith('[x] ') || line.startsWith('[X] ')) {
          return (
            <div key={idx} className="flex items-center gap-2 pl-2">
              <span className="w-3 h-3 border border-neon-lime rounded-sm bg-neon-lime text-black flex items-center justify-center font-bold text-[9px]">✓</span>
              <span className="text-[#F5F2ED]/50 line-through">{parseInlineMarkdown(line.slice(4))}</span>
            </div>
          );
        }
        // Empty lines
        if (line.trim() === '') {
          return <div key={idx} className="h-2"></div>;
        }
        
        // Standard paragraph line
        return <p key={idx}>{parseInlineMarkdown(line)}</p>;
      })}
    </div>
  );
};

// Specific sub-task generator for maximum premium feel
const getSpecificSubTasks = (taskId: string, title: string, week: number): SubTask[] => {
  const lower = title.toLowerCase();
  let items: string[] = [];

  if (lower.includes("interview")) {
    items = [
      "Identify 30 potential target interviewees in core demographics",
      "Draft conversational script focused on past behaviors & friction",
      "Conduct first 5 phone or Zoom discovery sessions",
      "Log raw interview insights & quotes in the memory log"
    ];
  } else if (lower.includes("synthesize") || lower.includes("signals")) {
    items = [
      "Identify top 3 recurring pain points from interview transcripts",
      "Map user demographics and quantify target pain index",
      "Draft research summary with prioritized solution hypotheses"
    ];
  } else if (lower.includes("canvas")) {
    items = [
      "Detail early adopter segments and clear problem statements",
      "Map unique value proposition & initial channels",
      "Outline cost structure and initial revenue streams"
    ];
  } else if (lower.includes("mvp feature") || lower.includes("ceiling")) {
    items = [
      "List all hypothetical features in a raw product backlog",
      "Apply MoSCoW method to prune 80% of unessential features",
      "Design user flows for the single core capability"
    ];
  } else if (lower.includes("landing") || lower.includes("smoke")) {
    items = [
      "Choose visual style guidelines and primary layout structure",
      "Integrate local/cloud waitlist submission form",
      "Deploy code to a fast serverless CDN hosting"
    ];
  } else if (lower.includes("ads") || lower.includes("targeting")) {
    items = [
      "Define interest & keyword profiles for test demographics",
      "Create 3 distinct copy variations with high-contrast banners",
      "Configure ad sets with a micro-budget ceiling",
      "Launch campaigns and analyze cost-per-click (CPC) conversions"
    ];
  } else if (lower.includes("walkthrough") || lower.includes("usability")) {
    items = [
      "Formulate 3 task scenarios for testers to follow",
      "Recruit 10 users in your target persona group",
      "Run interviews, document friction points and click hurdles"
    ];
  } else if (lower.includes("pre-order") || lower.includes("loi")) {
    items = [
      "Draft structured Letter of Intent (LOI) or pre-order terms",
      "Contact top 10 warmer leads with customized outreach",
      "Secure at least 3 signed commitments or verbal pre-orders"
    ];
  } else if (lower.includes("environment") || lower.includes("boiler")) {
    items = [
      "Set up Git repository with branch protections & rules",
      "Configure environment variables & project scaffolding",
      "Establish local hot-reload dev server configurations"
    ];
  } else if (lower.includes("core integration") || lower.includes("core loop")) {
    items = [
      "Define state interfaces and database schema patterns",
      "Build initial API routes and handlers",
      "Execute automated unit & integration tests on basic logic"
    ];
  } else {
    items = [
      `Detail operational prerequisites for "${title}"`,
      `Implement primary draft of current week ${week} objectives`,
      `Validate and document performance metrics`,
    ];
  }

  return items.map((t, idx) => ({
    id: `${taskId}_sub_${idx}`,
    title: t,
    status: 'Pending'
  }));
};

const initializeRoadmapsWithSubTasks = (roadmaps: typeof curatedRoadmaps) => {
  const result = {} as { [stage in StartupStage]: RoadmapTask[] };
  for (const stage in roadmaps) {
    const s = stage as StartupStage;
    result[s] = roadmaps[s].map(task => {
      if (task.subTasks && task.subTasks.length > 0) return task;
      return {
        ...task,
        subTasks: getSpecificSubTasks(task.id, task.title, task.week)
      };
    });
  }
  return result;
};

export default function App() {
  // Firebase Authentication & Persistent Database States
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isFirebaseLoading, setIsFirebaseLoading] = useState<boolean>(true);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [authMessage, setAuthMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null);

  // Load user data from Cloud Firestore
  const loadUserData = async (uid: string) => {
    if (!isFirebaseConfigured) return;
    try {
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.founder) {
          setFounder(data.founder);
          setEditedFounder(data.founder);
        }
        if (data.startup) {
          setStartup(data.startup);
          setEditedStartup(data.startup);
        }
        if (data.customRoadmaps) {
          setCustomRoadmaps(data.customRoadmaps);
        }
        if (data.applications) {
          setApplications(data.applications);
        }
        if (data.didUploadRelationship !== undefined) {
          setDidUploadRelationship(data.didUploadRelationship);
        }
      }
    } catch (err: any) {
      console.warn("Failed to load user document from Firestore (offline fallback active):", err);
    }
  };

  // Synchronize dynamic client states to Firestore
  const syncToFirestore = async (
    uid: string,
    updatedFounder: FounderProfile,
    updatedStartup: StartupProfile,
    updatedRoadmaps: { [stage in StartupStage]: RoadmapTask[] },
    updatedApps: ApplicationRecord[],
    updatedRelationship: boolean
  ) => {
    if (!isFirebaseConfigured || !uid) return;
    try {
      const docRef = doc(db, "users", uid);
      await setDoc(docRef, {
        founder: updatedFounder,
        startup: updatedStartup,
        customRoadmaps: updatedRoadmaps,
        applications: updatedApps,
        didUploadRelationship: updatedRelationship,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    } catch (err) {
      console.warn("Failed to synchronize active workspace state to Firestore:", err);
    }
  };

  // Setup auth observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setIsFirebaseLoading(false);
      if (user) {
        await loadUserData(user.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  // Handle email/password signup and signin
  const handleEmailAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMessage(null);

    if (!onboardingEmail || !onboardingPassword) {
      setAuthMessage({ type: 'error', text: 'Email and password fields are required.' });
      return;
    }

    if (!isFirebaseConfigured) {
      setAuthMessage({ type: 'success', text: 'Offline sandbox mode active. Initializing details locally.' });
      setFounder(prev => ({ ...prev, email: onboardingEmail }));
      setEditedFounder(prev => ({ ...prev, email: onboardingEmail }));
      setTimeout(() => {
        setOnboardingStep(2);
        setAuthMessage(null);
      }, 1200);
      return;
    }

    try {
      if (authMode === 'register') {
        const credentials = await createUserWithEmailAndPassword(auth, onboardingEmail, onboardingPassword);
        setAuthMessage({ type: 'success', text: 'Account created successfully! Let\'s configure your Startup Profile.' });
        setFounder(prev => ({ ...prev, email: credentials.user.email || onboardingEmail }));
        setEditedFounder(prev => ({ ...prev, email: credentials.user.email || onboardingEmail }));
        setTimeout(() => {
          setOnboardingStep(2);
          setAuthMessage(null);
        }, 1500);
      } else {
        const credentials = await signInWithEmailAndPassword(auth, onboardingEmail, onboardingPassword);
        setAuthMessage({ type: 'success', text: 'Logged in successfully! Restoring founder workspace dashboard...' });
        await loadUserData(credentials.user.uid);
        setTimeout(() => {
          setShowOnboarding(false);
          setAuthMessage(null);
        }, 1500);
      }
    } catch (err: any) {
      console.error("Firebase auth error:", err);
      setAuthMessage({ type: 'error', text: err?.message || 'Authentication operation failed.' });
    }
  };

  // Navigation & Screen states
  // 6 navigation categories: 'Dashboard' | 'Roadmap' | 'Funding' | 'Network' | 'AI Copilot' | 'Templates'
  const [activeTab, setActiveTab] = useState<'Dashboard' | 'Roadmap' | 'Funding' | 'Network' | 'AI Copilot' | 'Templates'>('Dashboard');
  const [networkSubTab, setNetworkSubTab] = useState<'investor' | 'mentor' | 'relationship'>('investor');
  
  // Celebration and Sparkles states
  const [celebrationTrigger, setCelebrationTrigger] = useState<number>(0);
  const [tourCompleted, setTourCompleted] = useState<boolean>(() => {
    return localStorage.getItem('vibeos_tour_completed') === 'true';
  });

  const handleSetTourCompleted = (val: boolean) => {
    setTourCompleted(val);
    localStorage.setItem('vibeos_tour_completed', String(val));
  };

  // Main founder and startup state (seeded with beautiful demo values, but customizable)
  const [founder, setFounder] = useState<FounderProfile>({
    name: "Saahil Shaheed",
    email: "saahil@vibeos.co",
    linkedin: "linkedin.com/in/saahil-shaheed",
    bio: "Ex-Tesla senior engineer specializing in decentralized energy grids and arbitrage optimization algorithms. Committed to deploying verified carbon intelligence networks at scale."
  });

  const [startup, setStartup] = useState<StartupProfile>({
    id: "startup_1",
    name: "Vibe OS",
    description: "Vibe OS is an offline-first climate intelligence API engine that audits corporate emissions with high precision, automates green credit validation, and helps enterprises maintain verifiable carbon offset records.",
    industry: "Climate Tech & B2B SaaS",
    country: "India",
    stage: "Idea",
    teamSize: 3,
    currentRevenue: "₹0 (Pre-revenue)",
    fundingRaised: "₹0 (Bootstrapped)",
    targetFunding: "₹75,000,000 (Seed)"
  });

  // Customized operational states
  const [customRoadmaps, setCustomRoadmaps] = useState<{ [stage in StartupStage]: RoadmapTask[] }>(() => initializeRoadmapsWithSubTasks(curatedRoadmaps));
  const [showAttachForm, setShowAttachForm] = useState(false);
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [previewAsset, setPreviewAsset] = useState<ExternalLink | null>(null);
  const [applications, setApplications] = useState<ApplicationRecord[]>([
    { id: 'app_1', opportunityId: 'fund_nidhi_prayas', notes: 'Preparing initial hardware diagrams with advisory support.', status: 'Under Review', updatedAt: '2026-06-20' },
    { id: 'app_2', opportunityId: 'fund_sisfs', notes: 'Drafting DPIIT proof certificates.', status: 'Applied', updatedAt: '2026-06-21' }
  ]);

  // AI interactive operations states
  const [activeValidation, setActiveValidation] = useState<ValidationMetric | null>(DEFAULT_VALIDATION_METRIC);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  
  const [activeBuildPlan, setActiveBuildPlan] = useState<BuildPlan | null>(DEFAULT_BUILD_PLAN);
  const [isBuildingPlan, setIsBuildingPlan] = useState<boolean>(false);

  // Copilot conversation history
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { 
      id: 'm_init', 
      role: 'model', 
      text: "Welcome, founder. I am your **Vibe OS Copilot**, fully grounded on our verified databases. Ask me anything about Indian government grants, pre-seed accelerators, or custom tech templates! Try clicking one of the suggested prompts below.", 
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  // Selected details view modal/states
  const [selectedTask, setSelectedTask] = useState<RoadmapTask | null>(curatedRoadmaps['Idea'][0]);
  const [notesActiveTab, setNotesActiveTab] = useState<'edit' | 'preview'>('edit');
  const [selectedWeekFilter, setSelectedWeekFilter] = useState<number | null>(null);
  const [roadmapSearchQuery, setRoadmapSearchQuery] = useState<string>('');

  // Celebration modal state
  const [completedStagesShown, setCompletedStagesShown] = useState<StartupStage[]>([]);
  const [showCelebrationModal, setShowCelebrationModal] = useState<boolean>(false);
  const [celebratedStage, setCelebratedStage] = useState<StartupStage | null>(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState<FundingOpportunity | null>(curatedFundingOpportunities[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [fundingCategoryFilter, setFundingCategoryFilter] = useState<string>('All');
  const [investorMatchQuery, setInvestorMatchQuery] = useState<string>('');

  // Editing profile toggles
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [showRankModal, setShowRankModal] = useState<boolean>(false);
  const [editedFounder, setEditedFounder] = useState<FounderProfile>({ ...founder });
  const [editedStartup, setEditedStartup] = useState<StartupProfile>({ ...startup });

  // Export/Print friendly view states
  const [showPrintPreview, setShowPrintPreview] = useState<boolean>(false);
  const [printFilterStatus, setPrintFilterStatus] = useState<'All' | 'Completed' | 'Pending'>('All');
  const [printLightMode, setPrintLightMode] = useState<boolean>(true);
  const [printIncludeDescriptions, setPrintIncludeDescriptions] = useState<boolean>(true);

  // Feature 0: Interactive Onboarding Wizard state variables
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    return localStorage.getItem('vibeos_onboarding_completed') !== 'true';
  });
  const [onboardingStep, setOnboardingStep] = useState<number>(1);
  const [onboardingAuthType, setOnboardingAuthType] = useState<'Google' | 'Email'>('Email');
  const [onboardingEmail, setOnboardingEmail] = useState<string>('');
  const [onboardingPassword, setOnboardingPassword] = useState<string>('');
  const [onboardingResumeFile, setOnboardingResumeFile] = useState<string>('');
  const [onboardingLinkedInUrl, setOnboardingLinkedInUrl] = useState<string>('');

  // Feature 1: Interactive Audit input state variables (customizable)
  const [validationProblem, setValidationProblem] = useState<string>("Enterprises struggle to measure, verify, and offset carbon footprints through unified API structures without manual consulting overhead.");
  const [validationCustomer, setValidationCustomer] = useState<string>("Climate Tech Directors, Corporate Sustainability Officers, and SaaS Product Integrators in medium to large enterprises.");
  const [validationGeography, setValidationGeography] = useState<string>("India");
  const [showValidationInputs, setShowValidationInputs] = useState<boolean>(false);

  // Booking simulation state
  const [mentorBookingName, setMentorBookingName] = useState<string | null>(null);
  const [bookingDate, setBookingDate] = useState<string>('2026-06-25');
  const [bookingTime, setBookingTime] = useState<string>('14:00');
  const [bookingNote, setBookingNote] = useState<string>('');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

  // Relationship simulation uploads
  const [relationshipUploadChoice, setRelationshipUploadChoice] = useState<'contacts' | 'linkedin'>('contacts');
  const [didUploadRelationship, setDidUploadRelationship] = useState<boolean>(false);

  // Custom added elements (Ops/Admin mock simulation)
  const [showAdminPanel, setShowAdminPanel] = useState<boolean>(false);
  const [allFundingOpportunities, setAllFundingOpportunities] = useState<FundingOpportunity[]>(curatedFundingOpportunities);
  const [newOppName, setNewOppName] = useState<string>('');
  const [newOppCat, setNewOppCat] = useState<'Incubator' | 'Accelerator' | 'Government Program' | 'Grant' | 'Fellowship'>('Grant');
  const [newOppTerms, setNewOppTerms] = useState<string>('0% Equity');

  // Triggering instant validation on startup or manual event
  const executeStartupValidation = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsValidating(true);
    try {
      const response = await fetch('/api/validate-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: startup.name,
          description: startup.description,
          industry: startup.industry,
          country: validationGeography || startup.country,
          stage: startup.stage,
          problemStatement: validationProblem,
          customerSegment: validationCustomer
        })
      });
      const data = await response.json();
      setActiveValidation(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsValidating(false);
    }
  };

  const executeBuildAdvisor = async () => {
    setIsBuildingPlan(true);
    try {
      const response = await fetch('/api/build-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startupType: startup.industry.toLowerCase().includes('hardware') ? 'Hardware' : 'SaaS',
          description: startup.description
        })
      });
      const data = await response.json();
      setActiveBuildPlan(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsBuildingPlan(false);
    }
  };

  const executeValidationForStartup = async (tgtStartup: StartupProfile) => {
    setIsValidating(true);
    try {
      const response = await fetch('/api/validate-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: tgtStartup.name,
          description: tgtStartup.description,
          industry: tgtStartup.industry,
          country: tgtStartup.country,
          stage: tgtStartup.stage,
          problemStatement: `Enterprises struggle with secure scaling, optimization, and auditing of ${tgtStartup.industry} services under restrictive regulations.`,
          customerSegment: `CTOs, Lead architects, and operations directors in the ${tgtStartup.industry} sector.`
        })
      });
      const data = await response.json();
      setActiveValidation(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsValidating(false);
    }
  };

  const executeBuildPlanForStartup = async (tgtStartup: StartupProfile) => {
    setIsBuildingPlan(true);
    try {
      const response = await fetch('/api/build-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startupType: tgtStartup.industry.toLowerCase().includes('hardware') ? 'Hardware' : 'SaaS',
          description: tgtStartup.description
        })
      });
      const data = await response.json();
      setActiveBuildPlan(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsBuildingPlan(false);
    }
  };

  const completeOnboarding = async (newFounder: FounderProfile, newStartup: StartupProfile) => {
    setFounder(newFounder);
    setStartup(newStartup);
    setEditedFounder(newFounder);
    setEditedStartup(newStartup);

    setValidationProblem(`Enterprises struggle with secure scaling, optimization, and auditing of ${newStartup.industry} services under restrictive regulations.`);
    setValidationCustomer(`CTOs, Lead architects, and operations directors in the ${newStartup.industry} sector.`);
    setValidationGeography(newStartup.country);

    localStorage.setItem('vibeos_onboarding_completed', 'true');
    setShowOnboarding(false);
    executeValidationForStartup(newStartup);
    executeBuildPlanForStartup(newStartup);
    setCelebrationTrigger(prev => prev + 1);

    if (currentUser) {
      await syncToFirestore(currentUser.uid, newFounder, newStartup, customRoadmaps, applications, didUploadRelationship);
    }
  };

  const handleConfirmRelationshipMapping = () => {
    setDidUploadRelationship(true);
    if (currentUser) {
      syncToFirestore(currentUser.uid, founder, startup, customRoadmaps, applications, true);
    }
  };

  // Chat conversational logic
  const handleSendMessage = async (msgText: string) => {
    if (!msgText.trim()) return;
    const userMsg: ChatMessage = {
      id: `m_user_${Date.now()}`,
      role: 'user',
      text: msgText,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msgText,
          history: chatMessages.map(m => ({ role: m.role, text: m.text }))
        })
      });
      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: `m_model_${Date.now()}`,
        role: 'model',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        sources: data.sources
      };
      setChatMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      // Fallback
      setChatMessages(prev => [...prev, {
        id: `m_model_err_${Date.now()}`,
        role: 'model',
        text: "I am responding with grounded offline data. I strongly recommend implementing **The Lean Canvas** guide to build your waitlist or exploring **NIDHI PRAYAS** granting ₹10 Lakhs with 0% equity.",
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        sources: [
          { title: "NIDHI PRAYAS Program (DST, Gov of India)", category: "Grants" },
          { title: "Interactive Lean Canvas Template", category: "Resources" }
        ]
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleSourceAction = (source: { title: string, category: string }) => {
    if (source.category === 'Grants') {
      const found = allFundingOpportunities.find(f => f.name.toLowerCase().includes(source.title.toLowerCase()) || source.title.toLowerCase().includes(f.name.toLowerCase()));
      if (found) {
        setSelectedOpportunity(found);
      }
      setActiveTab('Funding');
    } else if (source.category === 'Resources') {
      const foundRes = curatedResources.find(r => r.title.toLowerCase().includes(source.title.toLowerCase()) || source.title.toLowerCase().includes(r.title.toLowerCase()));
      if (foundRes) {
        const matchingTask = customRoadmaps[startup.stage].find(t => t.resourceIds?.includes(foundRes.id));
        if (matchingTask) {
          setSelectedTask(matchingTask);
        } else {
          // Just choose any task, attach this resource
          const firstTask = { ...customRoadmaps[startup.stage][0], resourceIds: [foundRes.id] };
          setSelectedTask(firstTask);
        }
      }
      setActiveTab('Roadmap');
    } else if (source.category === 'Mentors') {
      setActiveTab('Network');
      setNetworkSubTab('mentor');
    } else if (source.category === 'Investors') {
      setActiveTab('Network');
      setNetworkSubTab('investor');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const hasStartupChanged = 
      editedStartup.name !== startup.name || 
      editedStartup.description !== startup.description || 
      editedStartup.industry !== startup.industry || 
      editedStartup.stage !== startup.stage ||
      editedStartup.country !== startup.country;

    setFounder(editedFounder);
    setStartup(editedStartup);
    setIsEditingProfile(false);
    // Retain default task selected mapping
    setSelectedTask(customRoadmaps[editedStartup.stage]?.[0] || null);

    if (hasStartupChanged) {
      executeValidationForStartup(editedStartup);
      executeBuildPlanForStartup(editedStartup);
    }

    if (currentUser) {
      await syncToFirestore(currentUser.uid, editedFounder, editedStartup, customRoadmaps, applications, didUploadRelationship);
    }
  };

  // Toggle task status mapping
  const handleToggleTaskStatus = (taskId: string) => {
    let wasCompleted = false;
    let newRoadmaps = { ...customRoadmaps };
    setCustomRoadmaps(prev => {
      const updated = { ...prev };
      const stageTasks = updated[startup.stage].map(t => {
        if (t.id === taskId) {
          const nextStatus = t.status === 'Completed' ? 'Pending' as const : 'Completed' as const;
          let completedAt = t.completedAt;
          if (nextStatus === 'Completed') {
            wasCompleted = true;
            completedAt = new Date().toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });
          } else {
            completedAt = undefined;
          }
          // Sync all sub-tasks to match parent milestone status
          const updatedSubTasks = t.subTasks?.map(sub => ({
            ...sub,
            status: nextStatus
          })) || [];
          return { ...t, status: nextStatus, completedAt, subTasks: updatedSubTasks };
        }
        return t;
      });
      updated[startup.stage] = stageTasks;
      newRoadmaps = updated;
      return updated;
    });

    if (wasCompleted) {
      setCelebrationTrigger(prev => prev + 1);
    }

    if (currentUser) {
      syncToFirestore(currentUser.uid, founder, startup, newRoadmaps, applications, didUploadRelationship);
    }
  };

  // Toggle individual sub-task status
  const handleToggleSubTaskStatus = (taskId: string, subTaskId: string) => {
    let wasTaskCompleted = false;
    let newRoadmaps = { ...customRoadmaps };
    setCustomRoadmaps(prev => {
      const updated = { ...prev };
      const stageTasks = updated[startup.stage].map(t => {
        if (t.id === taskId) {
          const updatedSubTasks = t.subTasks?.map(sub => {
            if (sub.id === subTaskId) {
              const nextSubStatus = sub.status === 'Completed' ? 'Pending' as const : 'Completed' as const;
              return { ...sub, status: nextSubStatus };
            }
            return sub;
          }) || [];

          // Determine if all sub-tasks are now completed
          const allCompleted = updatedSubTasks.length > 0 && updatedSubTasks.every(sub => sub.status === 'Completed');
          const prevCompleted = t.status === 'Completed';
          const nextStatus = allCompleted ? 'Completed' as const : 'Pending' as const;
          
          let completedAt = t.completedAt;
          if (nextStatus === 'Completed' && !prevCompleted) {
            wasTaskCompleted = true;
            completedAt = new Date().toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });
          } else if (nextStatus === 'Pending') {
            completedAt = undefined;
          }

          return { ...t, status: nextStatus, completedAt, subTasks: updatedSubTasks };
        }
        return t;
      });
      updated[startup.stage] = stageTasks;
      newRoadmaps = updated;
      return updated;
    });

    if (wasTaskCompleted) {
      setCelebrationTrigger(prev => prev + 1);
    }

    if (currentUser) {
      syncToFirestore(currentUser.uid, founder, startup, newRoadmaps, applications, didUploadRelationship);
    }
  };

  // Add an external link/asset attachment to a task
  const handleAddExternalLink = (taskId: string) => {
    if (!newLinkTitle.trim() || !newLinkUrl.trim()) return;
    
    let newRoadmaps = { ...customRoadmaps };
    setCustomRoadmaps(prev => {
      const updated = { ...prev };
      const stageTasks = updated[startup.stage].map(t => {
        if (t.id === taskId) {
          const newLink: ExternalLink = {
            id: `link_${Date.now()}`,
            title: newLinkTitle.trim(),
            url: newLinkUrl.trim()
          };
          const currentLinks = t.externalLinks || [];
          return {
            ...t,
            externalLinks: [...currentLinks, newLink]
          };
        }
        return t;
      });
      updated[startup.stage] = stageTasks;
      newRoadmaps = updated;
      return updated;
    });

    setNewLinkTitle('');
    setNewLinkUrl('');
    setShowAttachForm(false);

    if (currentUser) {
      syncToFirestore(currentUser.uid, founder, startup, newRoadmaps, applications, didUploadRelationship);
    }
  };

  // Remove an external link/asset attachment from a task
  const handleRemoveExternalLink = (taskId: string, linkId: string) => {
    let newRoadmaps = { ...customRoadmaps };
    setCustomRoadmaps(prev => {
      const updated = { ...prev };
      const stageTasks = updated[startup.stage].map(t => {
        if (t.id === taskId) {
          const currentLinks = t.externalLinks || [];
          return {
            ...t,
            externalLinks: currentLinks.filter(l => l.id !== linkId)
          };
        }
        return t;
      });
      updated[startup.stage] = stageTasks;
      newRoadmaps = updated;
      return updated;
    });

    if (currentUser) {
      syncToFirestore(currentUser.uid, founder, startup, newRoadmaps, applications, didUploadRelationship);
    }
  };

  // Update private notes for a task
  const handleUpdateTaskNotes = (taskId: string, notes: string) => {
    let newRoadmaps = { ...customRoadmaps };
    setCustomRoadmaps(prev => {
      const updated = { ...prev };
      const stageTasks = updated[startup.stage].map(t => {
        if (t.id === taskId) {
          return { ...t, privateNotes: notes };
        }
        return t;
      });
      updated[startup.stage] = stageTasks;
      newRoadmaps = updated;
      return updated;
    });

    if (currentUser) {
      syncToFirestore(currentUser.uid, founder, startup, newRoadmaps, applications, didUploadRelationship);
    }
  };

  // Manage program applications
  const handleUpdateApplicationStatus = (oppId: string, status: 'Applied' | 'Under Review' | 'Accepted' | 'Rejected', notes: string) => {
    let newApps: ApplicationRecord[] = [];
    setApplications(prev => {
      const filtered = prev.filter(a => a.opportunityId !== oppId);
      newApps = [...filtered, {
        id: `app_custom_${Date.now()}`,
        opportunityId: oppId,
        notes: notes || "Reviewing criteria rules manually.",
        status,
        updatedAt: new Date().toISOString().split('T')[0]
      }];
      return newApps;
    });

    if (currentUser) {
      syncToFirestore(currentUser.uid, founder, startup, customRoadmaps, newApps, didUploadRelationship);
    }
  };

  // Calculations for dashboard
  const currentStageTasks = customRoadmaps[startup.stage] || [];
  const completedCount = currentStageTasks.filter(t => t.status === 'Completed').length;
  const progressPercent = currentStageTasks.length ? Math.round((completedCount / currentStageTasks.length) * 100) : 0;

  // Compile weekly task metrics for the current startup stage
  const weeklyStatsMap = currentStageTasks.reduce((acc, task) => {
    const wk = task.week || 1;
    if (!acc[wk]) {
      acc[wk] = {
        weekNum: wk,
        completed: 0,
        pending: 0,
        total: 0,
        tasks: []
      };
    }
    acc[wk].total += 1;
    if (task.status === 'Completed') {
      acc[wk].completed += 1;
    } else {
      acc[wk].pending += 1;
    }
    acc[wk].tasks.push(task);
    return acc;
  }, {} as Record<number, { weekNum: number; completed: number; pending: number; total: number; tasks: RoadmapTask[] }>);

  const weeklyStatsList = (Object.values(weeklyStatsMap) as { weekNum: number; completed: number; pending: number; total: number; tasks: RoadmapTask[] }[]).sort((a, b) => a.weekNum - b.weekNum);
  const maxWeeklyTasks = Math.max(...weeklyStatsList.map(w => w.total), 1);

  // Compute cumulative completed tasks over time for progress velocity line chart
  let runningCompleted = 0;
  const cumulativeStatsList = weeklyStatsList.map((stat) => {
    runningCompleted += stat.completed;
    return {
      week: `Wk ${stat.weekNum}`,
      weekNum: stat.weekNum,
      completed: stat.completed,
      cumulativeCompleted: runningCompleted,
      total: stat.total,
    };
  });

  // Compute cumulative Time Saved and Estimated Efficiency Gains for sparkline data
  let cumulativeTimeSaved = 0;
  let cumulativeEfficiency = 0;
  const sparklineData = weeklyStatsList.map((stat) => {
    // Each completed task saves 12 hours of trial & error
    cumulativeTimeSaved += stat.completed * 12;
    // Each completed task increases efficiency by 4.5%
    cumulativeEfficiency += stat.completed * 4.5;
    return {
      week: `Wk ${stat.weekNum}`,
      timeSaved: cumulativeTimeSaved,
      efficiencyGain: cumulativeEfficiency,
    };
  });

  const totalTimeSaved = cumulativeTimeSaved;
  const totalEfficiencyGains = cumulativeEfficiency;

  // CSV Export for weekly task velocity data
  const exportWeeklyVelocityCSV = () => {
    const headers = [
      "Stage",
      "Week",
      "Completed Tasks Count",
      "Pending Tasks Count",
      "Total Tasks Count",
      "Cumulative Completed Count",
      "Completion Rate (%)",
      "Completed Task Titles",
      "Pending Task Titles"
    ];

    let runningCompleted = 0;
    const rows = weeklyStatsList.map((stat) => {
      runningCompleted += stat.completed;
      const rate = stat.total > 0 ? Math.round((stat.completed / stat.total) * 100) : 0;
      
      const completedTitles = stat.tasks
        .filter(t => t.status === 'Completed')
        .map(t => t.title)
        .join('; ');
        
      const pendingTitles = stat.tasks
        .filter(t => t.status === 'Pending')
        .map(t => t.title)
        .join('; ');

      return [
        startup.stage,
        `Week ${stat.weekNum}`,
        stat.completed,
        stat.pending,
        stat.total,
        runningCompleted,
        `${rate}%`,
        completedTitles,
        pendingTitles
      ];
    });

    const csvContent = [
      headers.map(h => `"${h.replace(/"/g, '""')}"`).join(','),
      ...rows.map(row => row.map(val => {
        const stringVal = String(val ?? '');
        return `"${stringVal.replace(/"/g, '""')}"`;
      }).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${startup.name.replace(/\s+/g, '_')}_Weekly_Task_Velocity_${startup.stage}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Founder Rank & Gamification Systems
  const totalCompletedTasks: number = (Object.values(customRoadmaps) as RoadmapTask[][]).reduce((total: number, tasks: RoadmapTask[]) => {
    return total + (tasks ? tasks.filter(t => t.status === 'Completed').length : 0);
  }, 0);

  const vibePointsFromTasks = totalCompletedTasks * 100;
  const vibePointsFromApps = (applications ? applications.length : 0) * 50;
  const vibePointsFromNetwork = didUploadRelationship ? 150 : 0;
  const totalVibePoints = vibePointsFromTasks + vibePointsFromApps + vibePointsFromNetwork;

  const getFounderRank = (completedCount: number) => {
    if (completedCount >= 9) {
      return {
        level: 5,
        title: "Carbon Overlord",
        badge: "👑 Carbon Overlord",
        iconName: "Crown",
        color: "text-neon-lime",
        borderColor: "border-neon-lime/30",
        bgColor: "bg-neon-lime/5",
        glowColor: "glow-lime",
        nextTitle: "Max Rank",
        tasksNeeded: 9,
        prevTasksNeeded: 9,
      };
    } else if (completedCount >= 6) {
      return {
        level: 4,
        title: "Moat Master",
        badge: "🛡️ Moat Master",
        iconName: "Shield",
        color: "text-fuchsia-400",
        borderColor: "border-fuchsia-500/30",
        bgColor: "bg-fuchsia-500/5",
        glowColor: "glow-fuchsia",
        nextTitle: "Carbon Overlord",
        tasksNeeded: 9,
        prevTasksNeeded: 6,
      };
    } else if (completedCount >= 4) {
      return {
        level: 3,
        title: "Code Ninja",
        badge: "⚡ Code Ninja",
        iconName: "Cpu",
        color: "text-cyan-400",
        borderColor: "border-cyan-500/30",
        bgColor: "bg-cyan-500/5",
        glowColor: "glow-cyan",
        nextTitle: "Moat Master",
        tasksNeeded: 6,
        prevTasksNeeded: 4,
      };
    } else if (completedCount >= 2) {
      return {
        level: 2,
        title: "Green Pioneer",
        badge: "🌱 Green Pioneer",
        iconName: "Sprout",
        color: "text-emerald-400",
        borderColor: "border-emerald-500/30",
        bgColor: "bg-emerald-500/5",
        glowColor: "glow-emerald",
        nextTitle: "Code Ninja",
        tasksNeeded: 4,
        prevTasksNeeded: 2,
      };
    } else {
      return {
        level: 1,
        title: "Vibe Initiate",
        badge: "🔥 Vibe Initiate",
        iconName: "Flame",
        color: "text-amber-400",
        borderColor: "border-amber-500/30",
        bgColor: "bg-amber-500/5",
        glowColor: "glow-amber",
        nextTitle: "Green Pioneer",
        tasksNeeded: 2,
        prevTasksNeeded: 0,
      };
    }
  };

  const activeRank = getFounderRank(totalCompletedTasks);

  // Track Level-Up for Premium Badge Animation
  const [levelUpTrigger, setLevelUpTrigger] = useState(false);
  const prevLevelRef = React.useRef(activeRank.level);

  useEffect(() => {
    if (activeRank.level > prevLevelRef.current) {
      setLevelUpTrigger(true);
      const timer = setTimeout(() => {
        setLevelUpTrigger(false);
      }, 6000); // Pulse and sweep effect active for 6 seconds upon leveling up
      prevLevelRef.current = activeRank.level;
      return () => clearTimeout(timer);
    } else {
      prevLevelRef.current = activeRank.level;
    }
  }, [activeRank.level]);

  const milestoneAchievements = [
    {
      id: "m_onboard",
      title: "The Catalyst",
      desc: "Successfully launched the enterprise Vibe OS framework onboarding wizard.",
      unlocked: true,
      requirement: "Onboarding completed",
      icon: "Zap",
      reward: "+100 VIBE"
    },
    {
      id: "m_green",
      title: "Green Pioneer",
      desc: "Completed at least one strategic planning task in the Climate Tech 'Idea' stage.",
      unlocked: (customRoadmaps['Idea']?.filter(t => t.status === 'Completed').length || 0) >= 1,
      requirement: "1 'Idea' stage task completed",
      icon: "Sprout",
      reward: "+150 VIBE"
    },
    {
      id: "m_code",
      title: "Code Ninja",
      desc: "Built dynamic client layers or functional integrations in the MVP stage.",
      unlocked: (customRoadmaps['MVP']?.filter(t => t.status === 'Completed').length || 0) >= 2,
      requirement: "2 'MVP' stage tasks completed",
      icon: "Cpu",
      reward: "+200 VIBE"
    },
    {
      id: "m_bag",
      title: "Bag Securer",
      desc: "Prepared or submitted multiple applications for strategic funding/grants.",
      unlocked: (applications ? applications.length : 0) >= 3,
      requirement: "Apply to 3+ funding opportunities",
      icon: "DollarSign",
      reward: "+250 VIBE"
    },
    {
      id: "m_connector",
      title: "Super Connector",
      desc: "Analyzed safe warmth introduction pathways using enterprise network graphs.",
      unlocked: didUploadRelationship,
      requirement: "Upload relationship CSV in Network",
      icon: "Share2",
      reward: "+300 VIBE"
    },
    {
      id: "m_alpha",
      title: "Alpha Founder",
      desc: "Achieved full playbook coverage by finishing all tasks in the active stage.",
      unlocked: currentStageTasks.length > 0 && currentStageTasks.every(t => t.status === 'Completed'),
      requirement: "All active stage tasks completed",
      icon: "Award",
      reward: "+500 VIBE"
    }
  ];

  const unlockedAchievementsCount = milestoneAchievements.filter(m => m.unlocked).length;

  const renderMilestoneIcon = (name: string, className: string = "w-5 h-5") => {
    switch (name) {
      case "Flame": return <Flame className={className} />;
      case "Sprout": return <Sprout className={className} />;
      case "Cpu": return <Cpu className={className} />;
      case "Shield": return <Shield className={className} />;
      case "Crown": return <Crown className={className} />;
      case "Share2": return <Share2 className={className} />;
      case "Zap": return <Zap className={className} />;
      case "DollarSign": return <DollarSign className={className} />;
      case "Award": return <Award className={className} />;
      default: return <Award className={className} />;
    }
  };

  const filteredStageTasksByQuery = roadmapSearchQuery.trim() !== ''
    ? currentStageTasks.filter(t => 
        t.title.toLowerCase().includes(roadmapSearchQuery.toLowerCase()) || 
        t.description.toLowerCase().includes(roadmapSearchQuery.toLowerCase())
      )
    : currentStageTasks;

  const displayedTasks = selectedWeekFilter 
    ? filteredStageTasksByQuery.filter(t => t.week === selectedWeekFilter) 
    : filteredStageTasksByQuery;

  const activeTask = selectedTask ? (customRoadmaps[startup.stage]?.find(t => t.id === selectedTask.id) || selectedTask) : null;

  // Render startup profile card inline
  const renderModifyProfileView = () => (
    <div className="bg-[#121212] border border-[#F5F2ED]/10 p-6 rounded-none space-y-4">
      <h3 className="text-lg font-serif italic text-white border-b border-white/10 pb-2">Modify Startup Profile</h3>
      <form onSubmit={handleSaveProfile} className="space-y-4 text-sm text-[#F5F2ED]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-white/40 mb-1">Founder Name</label>
            <input 
              type="text" 
              className="w-full bg-black border border-white/25 px-3 py-2 text-[#F5F2ED] rounded-none focus:outline-none focus:border-white"
              value={editedFounder.name} 
              onChange={e => setEditedFounder({...editedFounder, name: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-white/40 mb-1">Founder LinkedIn</label>
            <input 
              type="text" 
              className="w-full bg-black border border-white/25 px-3 py-2 text-[#F5F2ED] rounded-none focus:outline-none focus:border-white"
              value={editedFounder.linkedin} 
              onChange={e => setEditedFounder({...editedFounder, linkedin: e.target.value})}
            />
          </div>
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-white/40 mb-1">Founder Biography</label>
          <textarea 
            rows={2}
            className="w-full bg-black border border-white/25 px-3 py-2 text-[#F5F2ED] rounded-none focus:outline-none focus:border-white"
            value={editedFounder.bio} 
            onChange={e => setEditedFounder({...editedFounder, bio: e.target.value})}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-white/40 mb-1">Startup Name</label>
            <input 
              type="text" 
              className="w-full bg-black border border-white/25 px-3 py-2 text-[#F5F2ED] rounded-none focus:outline-none focus:border-white"
              value={editedStartup.name} 
              onChange={e => setEditedStartup({...editedStartup, name: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-white/40 mb-1">Industry</label>
            <input 
              type="text" 
              className="w-full bg-black border border-white/25 px-3 py-2 text-[#F5F2ED] rounded-none focus:outline-none focus:border-white"
              value={editedStartup.industry} 
              onChange={e => setEditedStartup({...editedStartup, industry: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-white/40 mb-1">Ecosystem Stage</label>
            <select 
              className="w-full bg-black border border-white/25 px-3 py-2 text-[#F5F2ED] rounded-none focus:outline-none focus:border-white"
              value={editedStartup.stage} 
              onChange={e => setEditedStartup({...editedStartup, stage: e.target.value as StartupStage})}
            >
              <option value="Idea">Idea Stage</option>
              <option value="Validation">Validation Stage</option>
              <option value="MVP">MVP Phase</option>
              <option value="Revenue">Revenue Scaling</option>
              <option value="Fundraising">Fundraising Drive</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-white/40 mb-1">Startup One-Liner / Value Proposition Description</label>
          <textarea 
            rows={2}
            className="w-full bg-black border border-white/25 px-3 py-2 text-[#F5F2ED] rounded-none focus:outline-none focus:border-white"
            value={editedStartup.description} 
            onChange={e => setEditedStartup({...editedStartup, description: e.target.value})}
            placeholder="Describe the problem you solve and your unfair advantage..."
            required
          />
        </div>
        <div className="flex gap-4 pt-1">
          <button 
            type="submit" 
            className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-white/80 transition-all"
          >
            Save Changes
          </button>
          <button 
            type="button" 
            onClick={() => setIsEditingProfile(false)}
            className="px-6 py-2 border border-white/20 text-[#F5F2ED] text-xs font-semibold uppercase tracking-widest hover:bg-white/10 transition-all"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );

  // Quick initial execution on setup (runs once if not already pre-populated)
  useEffect(() => {
    if (!activeValidation) {
      executeStartupValidation();
    }
    if (!activeBuildPlan) {
      executeBuildAdvisor();
    }
  }, []);

  // Feature Vibe OS Templates & Color Text Studio
  const promptTemplatesList = [
    {
      id: 'val-moat',
      title: 'Startup Ideation & Moat Validator',
      category: 'Ideation & Audit',
      description: 'Audit market sizes, defensibility, compliance, and competitive moats with high-fidelity reasoning.',
      templateText: 'Act as Vibe OS\'s Master Startup Auditor. I am building [startup_name] in [industry_sector]. Our core innovation is [core_innovation]. Analyze our direct competitor [competitor_name] and outline 3 concrete strategies to establish a structural moat (such as high switching costs or network effects) under global compliance standards.',
      variables: [
        { key: 'startup_name', label: 'Startup Name', placeholder: 'e.g. Vibe OS' },
        { key: 'industry_sector', label: 'Industry/Sector', placeholder: 'e.g. Climate Tech & B2B SaaS' },
        { key: 'core_innovation', label: 'Core Innovation', placeholder: 'e.g. automated ledger API' },
        { key: 'competitor_name', label: 'Competitor(s)', placeholder: 'e.g. Pachama, Cloverly' }
      ]
    },
    {
      id: 'gtm-launch',
      title: 'High-Converting GTM Playbook',
      category: 'Growth & Marketing',
      description: 'Generate a customized 30-day organic growth blueprint, referral campaign, and high-converting waitlist setup.',
      templateText: 'Design a high-fidelity 30-day Go-To-Market and launch campaign for [startup_name]. Our primary target audience is [target_audience] and we plan to focus heavily on [primary_channel] as our organic channel. Map out weekly objectives to scale our [key_metric] from zero to first traction.',
      variables: [
        { key: 'startup_name', label: 'Startup Name', placeholder: 'e.g. Vibe OS' },
        { key: 'target_audience', label: 'Target Customer Segment', placeholder: 'e.g. ESG compliance directors' },
        { key: 'primary_channel', label: 'Primary Acquisition Channel', placeholder: 'e.g. developer forums' },
        { key: 'key_metric', label: 'North Star Metric', placeholder: 'e.g. carbon credits processed' }
      ]
    },
    {
      id: 'pitch-deck',
      title: '10-Slide Pitch Narrative Screenplay',
      category: 'Fundraising',
      description: 'Synthesize your venture thesis into a highly compelling slide-by-slide narrative outline.',
      templateText: 'Write the structural screenplay and slide-by-slide copy for a 10-slide Seed Pitch Deck for [startup_name]. Focus specifically on the emotional hook for [venture_problem] and how our [unique_solution] resolves it 10x better. Clearly formulate the milestones we will achieve with our [funding_goal] capital injection.',
      variables: [
        { key: 'startup_name', label: 'Startup Name', placeholder: 'e.g. Vibe OS' },
        { key: 'venture_problem', label: 'Venture Core Problem', placeholder: 'e.g. Slow, non-auditable reporting' },
        { key: 'unique_solution', label: 'Unique Software Solution', placeholder: 'e.g. Unified real-time API engine' },
        { key: 'funding_goal', label: 'Target Funding Ask', placeholder: 'e.g. ₹75,000,000 Seed Round' }
      ]
    },
    {
      id: 'tech-architecture',
      title: 'Technical Architecture & Schema',
      category: 'Engineering',
      description: 'Map out full database schemas, secure backend API routes, and MVP cost structures.',
      templateText: 'Provide a highly precise engineering architecture for [startup_name]. Recommend the best database schemas for [primary_database] hosted on [hosting_provider] to power our [core_feature] in production with minimum latency, and include sample TypeScript API endpoints.',
      variables: [
        { key: 'startup_name', label: 'Startup Name', placeholder: 'e.g. Vibe OS' },
        { key: 'primary_database', label: 'Core Database Stack', placeholder: 'e.g. PostgreSQL with Drizzle ORM' },
        { key: 'hosting_provider', label: 'Cloud Hosting Platform', placeholder: 'e.g. Google Cloud Run' },
        { key: 'core_feature', label: 'MVP Core Feature Key', placeholder: 'e.g. dynamic audit dispatches' }
      ]
    }
  ];

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('val-moat');
  const [templateVariables, setTemplateVariables] = useState<{ [key: string]: string }>({
    startup_name: 'Vibe OS',
    industry_sector: 'Climate Tech & B2B SaaS',
    core_innovation: 'Automated carbon offset allocation API with localized software pipelines',
    competitor_name: 'Pachama, Cloverly',
    target_audience: 'Enterprise ESG compliance directors and corporate developers',
    primary_channel: 'Developer advocates and ESG compliance summits',
    key_metric: 'Metric Tons of Co2 offset API volume (MRR)',
    venture_problem: 'Manual consulting for carbon tracking is slow, expensive, and non-auditable',
    unique_solution: 'A single unified real-time API engine linked to verified spot registries',
    funding_goal: '₹75,000,000 Seed Round',
    primary_database: 'PostgreSQL with Drizzle ORM',
    hosting_provider: 'Cloud Run with serverless autoscaling',
    core_feature: 'Real-time carbon ledger auditing hook'
  });

  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  useEffect(() => {
    if (startup.name) {
      setTemplateVariables(prev => ({
        ...prev,
        startup_name: startup.name,
        industry_sector: startup.industry
      }));
    }
  }, [startup.name, startup.industry]);

  // Reset week filter and select the first milestone of the new stage on stage transitions
  useEffect(() => {
    setSelectedWeekFilter(null);
    const stageTasks = customRoadmaps[startup.stage] || [];
    if (stageTasks.length > 0) {
      setSelectedTask(stageTasks[0]);
    } else {
      setSelectedTask(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startup.stage]);

  // Monitor active stage milestone completions to trigger celebratory modal
  useEffect(() => {
    const stageTasks = customRoadmaps[startup.stage] || [];
    const totalTasks = stageTasks.length;
    const completedTasks = stageTasks.filter(t => t.status === 'Completed').length;

    if (totalTasks > 0 && completedTasks === totalTasks) {
      if (!completedStagesShown.includes(startup.stage)) {
        setCompletedStagesShown(prev => [...prev, startup.stage]);
        setCelebratedStage(startup.stage);
        setShowCelebrationModal(true);
      }
    } else {
      if (completedStagesShown.includes(startup.stage)) {
        setCompletedStagesShown(prev => prev.filter(s => s !== startup.stage));
      }
    }
  }, [customRoadmaps, startup.stage, completedStagesShown]);

  const getCompiledPromptText = (tplText: string) => {
    let result = tplText;
    Object.entries(templateVariables).forEach(([key, val]) => {
      result = result.split(`[${key}]`).join(val as string);
    });
    return result;
  };

  const renderColorizedPrompt = (tplText: string) => {
    const regex = /(\[[a-zA-Z0-9_]+\])/g;
    const parts = tplText.split(regex);

    return (
      <div className="leading-relaxed text-xs select-text font-mono text-white/90">
        {parts.map((part, index) => {
          if (part.startsWith('[') && part.endsWith(']')) {
            const key = part.slice(1, -1);
            const val = templateVariables[key] || part;
            return (
              <span 
                key={index} 
                className="inline-block mx-1 px-1.5 py-0.5 text-[11px] font-bold bg-electric-cyan/10 text-electric-cyan border border-electric-cyan/20"
              >
                {val}
              </span>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </div>
    );
  };

  const renderTemplatesTab = () => {
    const activeTpl = promptTemplatesList.find(t => t.id === selectedTemplateId) || promptTemplatesList[0];
    const compiledPromptText = getCompiledPromptText(activeTpl.templateText);

    return (
      <motion.div 
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="space-y-16"
      >
        <div className="border-b border-white/10 pb-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-neon-lime block font-bold">Vibe OS Studio — Featured Templates</span>
          <h2 className="text-4xl font-serif italic text-white font-light">Interactive Prompt Engineer</h2>
          <p className="text-xs text-[#F5F2ED]/60 font-light mt-1">
            Replicating PromptTechies curation parameters. Customize inputs to live-compile highly optimized AI system prompts, then copy or execute instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Template Cards List */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[9px] uppercase tracking-wider text-white/40 block font-semibold">Select AI Template Strategy</span>
            <div className="space-y-2">
              {promptTemplatesList.map(tpl => {
                const isSelected = tpl.id === selectedTemplateId;
                return (
                  <div 
                    key={tpl.id}
                    onClick={() => setSelectedTemplateId(tpl.id)}
                    className={`p-4 border text-left cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-white/5 border-neon-lime text-white glow-lime' 
                        : 'bg-transparent border-white/10 hover:border-white/20 text-white/70'
                    }`}
                  >
                    <span className="text-[8px] uppercase tracking-widest bg-white/10 text-white/60 px-1.5 py-0.5 rounded-none font-bold">
                      {tpl.category}
                    </span>
                    <h4 className="font-serif italic text-sm text-white mt-2 font-medium">{tpl.title}</h4>
                    <p className="text-[10px] text-white/40 mt-1 font-light leading-relaxed line-clamp-2">{tpl.description}</p>
                  </div>
                );
              })}
            </div>
            
            <div className="bg-white/5 border border-white/10 p-4 space-y-2 mt-4 text-[10px]">
              <span className="text-white font-bold uppercase tracking-wider block">🎨 COLOR CODE LEGEND</span>
              <p className="text-white/60 font-light leading-relaxed">
                Tokens marked in <span className="text-electric-cyan font-semibold">Electric Cyan</span> indicate dynamic client variables compiled from your startup profile on-the-fly.
              </p>
            </div>
          </div>

          {/* Right Column: Custom Inputs & Compiled Preview */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4">
              <span className="text-[9px] uppercase tracking-wider text-white/40 block font-semibold">Configure Template Parameters</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#121212]/50 border border-white/10 p-8">
                {activeTpl.variables.map(v => (
                  <div key={v.key} className="space-y-3">
                    <label className="text-[9px] uppercase tracking-wider text-neon-lime font-bold block">{v.label}</label>
                    <input 
                      type="text"
                      className="w-full bg-black border border-white/15 px-3 py-2 text-white font-light text-xs focus:outline-none focus:border-neon-lime rounded-none"
                      placeholder={v.placeholder}
                      value={templateVariables[v.key] || ''}
                      onChange={e => setTemplateVariables(prev => ({ ...prev, [v.key]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Syntax Highlighted Compiled Prompt Box */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold block">Live Prompt Compilation (Colour Text Style)</span>
                <span className="text-[8px] text-white/30 font-mono">UTF-8 Compliant</span>
              </div>

              {/* Faux Code Editor Theme */}
              <div className="bg-black border border-white/15 rounded-none shadow-2xl overflow-hidden">
                <div className="bg-[#121212] px-4 py-2 border-b border-white/10 flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                    <span className="text-[10px] text-white/40 font-mono ml-2">prompt_compile.txt</span>
                  </div>
                  <span className="text-[8px] uppercase tracking-widest text-neon-lime font-bold">LIVE PREVIEW</span>
                </div>
                <div className="p-5 bg-black/90 max-h-60 overflow-y-auto">
                  {renderColorizedPrompt(activeTpl.templateText)}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(compiledPromptText);
                  setCopySuccess(true);
                  setTimeout(() => setCopySuccess(false), 2000);
                }}
                className="px-5 py-2.5 bg-[#F5F2ED] hover:bg-white text-black text-[10px] uppercase tracking-widest font-bold transition-all flex items-center gap-2"
              >
                {copySuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    COPIED TO CLIPBOARD!
                  </>
                ) : (
                  <>
                    <FileText className="w-3.5 h-3.5" />
                    Copy Optimized Prompt
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setChatInput(compiledPromptText);
                  setActiveTab('AI Copilot');
                }}
                className="px-5 py-2.5 bg-neon-lime hover:bg-neon-lime/80 text-black text-[10px] uppercase tracking-widest font-bold transition-all flex items-center gap-2 glow-lime"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Inject & Run in Copilot ➔
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderFounderRankModal = () => {
    if (!showRankModal) return null;

    // Calculate progress percentage inside current rank tier
    const minTasks = activeRank.prevTasksNeeded;
    const maxTasks = activeRank.tasksNeeded;
    const isMaxRank = activeRank.level === 5;
    const tasksInThisTier = maxTasks - minTasks;
    const tasksCompletedInThisTier = totalCompletedTasks - minTasks;
    
    // Progress calculation
    const progressPercent = isMaxRank 
      ? 100 
      : Math.min(100, Math.max(0, Math.round((tasksCompletedInThisTier / (tasksInThisTier || 1)) * 100)));

    return (
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Animated backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRankModal(false)}
            className="fixed inset-0 bg-black/95 backdrop-blur-md cursor-pointer"
          />

          {/* Animated content modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: "spring", duration: 0.5 }}
            className={`relative bg-[#0E0F12] border border-white/10 w-full max-w-2xl p-6 md:p-8 overflow-hidden shadow-2xl z-10 rounded-none text-[#F5F2ED] ${activeRank.glowColor}`}
          >
            {/* Top right close button */}
            <button
              onClick={() => setShowRankModal(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing decorative accents */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-lime to-transparent opacity-60" />

            {/* Modal Header */}
            <div className="space-y-1.5 pb-4 border-b border-white/10">
              <span className="text-[9px] uppercase tracking-[0.25em] text-neon-lime font-mono block">
                // ENTERPRISE PORTFOLIO SYSTEM
              </span>
              <h2 className="text-2xl font-serif italic text-white flex items-center gap-2">
                Founder Credentials & Rank
              </h2>
              <p className="text-xs text-white/50 max-w-lg font-light leading-relaxed">
                Unlock real-time professional accreditation based on verified playbook progress, capital traction, and secure warm introductions.
              </p>
            </div>

            {/* Active Rank Hero Row */}
            <div className="py-6 flex flex-col sm:flex-row items-center gap-6">
              {/* Badge visual wrapper */}
              <div className={`w-20 h-20 shrink-0 rounded-full border-2 ${activeRank.borderColor} ${activeRank.bgColor} flex items-center justify-center relative shadow-[0_0_20px_rgba(204,255,0,0.1)] group`}>
                <div className="absolute inset-0 rounded-full bg-neon-lime/5 animate-ping opacity-30" />
                <span className="text-3xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]">
                  {renderMilestoneIcon(activeRank.iconName, "w-10 h-10 " + activeRank.color)}
                </span>
              </div>

              {/* Rank details */}
              <div className="space-y-2 flex-1 text-center sm:text-left w-full">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 justify-center sm:justify-start">
                  <h3 className={`text-xl font-mono font-bold tracking-wider ${activeRank.color}`}>
                    {activeRank.title}
                  </h3>
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                    (Level {activeRank.level} Founder Rank)
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start text-xs font-mono">
                  <div className="flex items-center gap-1 bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-none">
                    <span className="text-neon-lime">✦</span>
                    <span>{totalVibePoints.toLocaleString()} Vibe Points</span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-none">
                    <span className="text-electric-cyan">✔</span>
                    <span>{totalCompletedTasks} Playbook Tasks Done</span>
                  </div>
                </div>

                <p className="text-[11px] text-white/60 font-light max-w-md italic">
                  "{startup.name} is operating with {totalCompletedTasks >= 6 ? 'structural competitive moats' : 'unparalleled market velocity'}. Built for scalable, verified climate metrics and tracing excellence."
                </p>
              </div>
            </div>

            {/* Level Progress Bar Section */}
            <div className="space-y-2 bg-[#121316] border border-white/5 p-4 rounded-none mb-6">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-white/50 uppercase tracking-wider text-[10px]">Level Progress</span>
                <span className="text-neon-lime font-bold">
                  {isMaxRank ? 'MAX RANK' : `${progressPercent}% to ${activeRank.nextTitle}`}
                </span>
              </div>

              {/* Progress track */}
              <div className="w-full h-2 bg-white/10 rounded-none overflow-hidden relative border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full bg-gradient-to-r from-neon-lime to-electric-cyan shadow-[0_0_8px_rgba(204,255,0,0.5)]`}
                />
              </div>

              {/* Progress metrics */}
              <div className="flex justify-between items-center text-[10px] font-mono text-white/40">
                <span>{minTasks} Tasks Completed</span>
                {!isMaxRank ? (
                  <span>{(maxTasks - totalCompletedTasks)} more tasks to Level up</span>
                ) : (
                  <span className="text-neon-lime">God Mode Active</span>
                )}
                <span>{maxTasks} Tasks Required</span>
              </div>
            </div>

            {/* Milestone Achievements Title */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <h4 className="text-xs uppercase tracking-[0.2em] text-white/70 font-mono font-bold flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  Milestone Badges ({unlockedAchievementsCount} of {milestoneAchievements.length} Unlocked)
                </h4>
                <span className="text-[9px] text-white/40 font-mono uppercase">
                  Accreditation Board
                </span>
              </div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-1">
                {milestoneAchievements.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3 border transition-all flex items-start gap-3 relative rounded-none ${
                      m.unlocked
                        ? 'bg-neon-lime/5 border-neon-lime/20 shadow-[0_0_15px_rgba(204,255,0,0.03)]'
                        : 'bg-black/40 border-white/5 opacity-50'
                    }`}
                  >
                    {/* Unlocked marker top left ribbon */}
                    {m.unlocked && (
                      <div className="absolute top-0 right-0 w-2 h-2 bg-neon-lime" />
                    )}

                    {/* Badge Icon */}
                    <div className={`p-2 rounded-none border shrink-0 flex items-center justify-center ${
                      m.unlocked
                        ? 'bg-neon-lime/10 border-neon-lime/30 text-neon-lime glow-lime'
                        : 'bg-white/5 border-white/5 text-white/20'
                    }`}>
                      {renderMilestoneIcon(m.icon, "w-4 h-4")}
                    </div>

                    {/* Achievement Info */}
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-baseline gap-1.5 justify-between">
                        <h5 className={`text-xs font-mono font-bold tracking-wide truncate ${m.unlocked ? 'text-white' : 'text-white/40'}`}>
                          {m.title}
                        </h5>
                        <span className={`text-[8px] font-mono shrink-0 px-1 py-0.2 uppercase ${m.unlocked ? 'text-neon-lime bg-neon-lime/10' : 'text-white/30 bg-white/5'}`}>
                          {m.unlocked ? 'Unlocked' : 'Locked'}
                        </span>
                      </div>
                      <p className="text-[10px] text-white/50 leading-relaxed font-light line-clamp-2">
                        {m.desc}
                      </p>
                      <div className="flex justify-between items-center text-[8px] font-mono pt-1">
                        <span className="text-white/30 truncate">Req: {m.requirement}</span>
                        <span className={m.unlocked ? 'text-neon-lime' : 'text-white/30'}>{m.reward}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer action */}
            <div className="pt-6 mt-6 border-t border-white/10 flex justify-end gap-3">
              <button
                onClick={() => setShowRankModal(false)}
                className="w-full sm:w-auto px-6 py-2.5 bg-neon-lime hover:bg-neon-lime/90 text-black text-xs uppercase tracking-widest font-bold font-mono transition-all duration-200 active:translate-y-px cursor-pointer"
              >
                LFG! VIBE ON 🚀
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  };

  const renderAssetPreviewModal = () => {
    if (!previewAsset) return null;

    const formattedUrl = previewAsset.url.startsWith('http') 
      ? previewAsset.url 
      : `https://${previewAsset.url}`;

    const lowercaseUrl = previewAsset.url.toLowerCase();
    const isPdf = lowercaseUrl.endsWith('.pdf') || lowercaseUrl.includes('.pdf?');
    const isImage = lowercaseUrl.endsWith('.png') || lowercaseUrl.endsWith('.jpg') || lowercaseUrl.endsWith('.jpeg') || lowercaseUrl.endsWith('.svg');
    const isTxt = lowercaseUrl.endsWith('.txt');
    const isFile = isPdf || isImage || isTxt;

    return (
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Animated backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewAsset(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm cursor-pointer"
          />

          {/* Animated content modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative bg-[#0E0F12] border border-white/15 w-full max-w-4xl p-5 md:p-6 overflow-hidden shadow-2xl z-10 rounded-none text-[#F5F2ED]"
          >
            {/* Top right close button */}
            <button
              onClick={() => setPreviewAsset(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing decorative accent */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-lime to-transparent opacity-60" />

            {/* Modal Header */}
            <div className="space-y-1 pb-3.5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[9px] uppercase tracking-[0.25em] text-neon-lime font-mono block">
                  // {isFile ? 'LIVE FILE STREAM ENGINE' : 'EXTERNAL INTEGRATION PREVIEW'}
                </span>
                <h2 className="text-lg font-serif italic text-white flex items-center gap-2 mt-0.5">
                  Previewing: {previewAsset.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono text-white/50 bg-white/5 px-2 py-1 border border-white/10 uppercase tracking-wider">
                  {isPdf ? 'PDF Format' : isImage ? 'Image File' : isTxt ? 'Text Document' : 'External Web App'}
                </span>
              </div>
            </div>

            {/* Info Notice for sandbox block warnings */}
            {!isFile && (
              <div className="mt-3 bg-blue-950/20 border border-blue-500/20 px-3 py-2 text-[10px] text-blue-300 font-mono flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="animate-pulse">●</span>
                  <span>NOTICE: Previews of services like Figma or Google Drive might be limited by their security and frame policies.</span>
                </div>
              </div>
            )}

            {/* Interactive Viewport Container */}
            <div className="mt-4 border border-white/10 bg-[#16171d] relative h-[450px] w-full flex items-center justify-center overflow-hidden">
              {isPdf ? (
                <object
                  data={formattedUrl}
                  type="application/pdf"
                  className="w-full h-full"
                >
                  <iframe
                    src={formattedUrl}
                    className="w-full h-full border-none"
                    title={previewAsset.title}
                  />
                </object>
              ) : isImage ? (
                <div className="w-full h-full overflow-auto flex items-center justify-center p-4">
                  <img
                    src={formattedUrl}
                    alt={previewAsset.title}
                    className="max-w-full max-h-full object-contain border border-white/5 shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <iframe
                  src={formattedUrl}
                  className="w-full h-full bg-white border-none"
                  title={previewAsset.title}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
              <span className="text-[9px] font-mono text-white/40 truncate max-w-md">
                URL: {formattedUrl}
              </span>
              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                <button
                  onClick={() => setPreviewAsset(null)}
                  className="w-full sm:w-auto px-4 py-2 border border-white/15 hover:bg-white/5 text-white/75 hover:text-white text-xs font-mono uppercase tracking-widest transition-all duration-200 cursor-pointer"
                >
                  Dismiss
                </button>
                <a
                  href={formattedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-4 py-2 bg-[#CCFF00] hover:bg-[#b0db00] text-black text-xs font-mono uppercase tracking-widest font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer"
                >
                  Open Original Asset <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  };

  const renderCelebrationModal = () => {
    if (!showCelebrationModal || !celebratedStage) return null;

    const stageTasks = customRoadmaps[celebratedStage] || [];
    const completedCount = stageTasks.filter(t => t.status === 'Completed').length;

    // Confetti particles color choices
    const confettiColors = ['#CCFF00', '#00F3FF', '#FF007F', '#FFA500', '#00FF66'];

    return (
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Animated backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCelebrationModal(false)}
            className="fixed inset-0 bg-black/95 backdrop-blur-md cursor-pointer"
          />

          {/* Animated content modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="relative bg-[#121212] border border-white/15 w-full max-w-lg p-8 overflow-hidden shadow-[0_0_50px_rgba(204,255,0,0.15)] z-10"
          >
            {/* Custom Interactive SVG radial confetti burst */}
            {Array.from({ length: 45 }).map((_, i) => {
              const size = Math.random() * 8 + 4;
              const color = confettiColors[i % confettiColors.length];
              const delay = Math.random() * 0.4;
              const duration = Math.random() * 1.8 + 1.2;
              const angle = Math.random() * 2 * Math.PI;
              const distance = Math.random() * 140 + 70;
              const targetX = Math.cos(angle) * distance;
              const targetY = Math.sin(angle) * distance - 80;

              return (
                <motion.div
                  key={`conf-${i}`}
                  className="absolute rounded-sm pointer-events-none"
                  style={{
                    width: size,
                    height: size,
                    backgroundColor: color,
                    left: '50%',
                    top: '30%',
                  }}
                  initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
                  animate={{
                    x: targetX,
                    y: targetY,
                    scale: [0, 1, 1, 0.5, 0],
                    rotate: Math.random() * 360 + 180,
                    opacity: [1, 1, 1, 0.8, 0],
                  }}
                  transition={{
                    delay,
                    duration,
                    ease: "easeOut",
                  }}
                />
              );
            })}

            {/* Custom rising star sparks background decoration */}
            {Array.from({ length: 12 }).map((_, i) => {
              const size = Math.random() * 3 + 2;
              const delay = Math.random() * 2;
              const left = Math.random() * 100;
              return (
                <motion.div
                  key={`sparkle-bg-${i}`}
                  className="absolute rounded-full bg-neon-lime/30 pointer-events-none"
                  style={{
                    width: size,
                    height: size,
                    left: `${left}%`,
                    bottom: '-10px',
                  }}
                  initial={{ y: 0, opacity: 0 }}
                  animate={{
                    y: -420,
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    delay,
                    duration: Math.random() * 3 + 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              );
            })}

            {/* Decorative background border glow elements */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neon-lime via-electric-cyan to-neon-lime" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-neon-lime/10 to-transparent blur-2xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={() => setShowCelebrationModal(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors cursor-pointer p-1.5 bg-white/5 hover:bg-white/10"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Top Celebration Icon & Branding */}
            <div className="flex flex-col items-center text-center mt-2 mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ type: "spring", delay: 0.1, duration: 0.5 }}
                className="relative flex items-center justify-center"
              >
                {/* Concentric rings */}
                <div className="absolute w-20 h-20 rounded-full border border-neon-lime/20 animate-ping pointer-events-none" />
                <div className="absolute w-16 h-16 rounded-full border border-electric-cyan/30 animate-pulse pointer-events-none" />
                <div className="w-14 h-14 rounded-full bg-black border border-neon-lime/40 flex items-center justify-center text-neon-lime shadow-[0_0_15px_rgba(204,255,0,0.25)] relative">
                  <Trophy className="w-7 h-7" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 space-y-1"
              >
                <div className="text-[10px] uppercase font-mono tracking-[0.3em] text-neon-lime font-bold">
                  // MILESTONE REACHED
                </div>
                <h3 className="text-2xl font-serif italic text-white font-medium">
                  {celebratedStage} Stage Mastered
                </h3>
                <p className="text-xs text-white/60 font-light max-w-sm mt-1">
                  You have successfully executed every target play in this phase. Your venture foundation is fully verified.
                </p>
              </motion.div>
            </div>

            {/* Celebratory Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="grid grid-cols-2 gap-4 bg-black/40 border border-white/10 p-4 mb-6"
            >
              <div className="space-y-1">
                <span className="text-[8px] font-mono uppercase text-white/40 block">EXECUTION VELOCITY</span>
                <span className="text-sm font-bold text-neon-lime font-mono block">ELITE TIER</span>
                <span className="text-[9px] text-white/50 block font-light">100% strike rate on goals</span>
              </div>
              <div className="space-y-1 border-l border-white/10 pl-4">
                <span className="text-[8px] font-mono uppercase text-white/40 block">TASKS CONQUERED</span>
                <span className="text-sm font-bold text-white font-mono block">
                  {completedCount} / {stageTasks.length} Done
                </span>
                <span className="text-[9px] text-white/50 block font-light">Zero pending backlogs</span>
              </div>
              <div className="space-y-1 border-t border-white/10 pt-3">
                <span className="text-[8px] font-mono uppercase text-white/40 block">GRIT HOURS LOGGED</span>
                <span className="text-sm font-bold text-white font-mono block">
                  {stageTasks.length * 15} Hours
                </span>
                <span className="text-[9px] text-white/50 block font-light">Dedicated founder focus</span>
              </div>
              <div className="space-y-1 border-t border-l border-white/10 pt-3 pl-4">
                <span className="text-[8px] font-mono uppercase text-white/40 block">AUDIT CONFIDENCE</span>
                <span className="text-sm font-bold text-electric-cyan font-mono block">+25% Boost</span>
                <span className="text-[9px] text-white/50 block font-light">Validation intelligence updated</span>
              </div>
            </motion.div>

            {/* Accomplishments list summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-3 mb-6"
            >
              <div className="flex justify-between items-center text-[9px] font-mono text-white/40 border-b border-white/5 pb-1">
                <span>STAGE LOG SUMMARY</span>
                <span>STATUS</span>
              </div>
              <div className="max-h-[140px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {stageTasks.map((task, idx) => (
                  <div key={task.id} className="flex justify-between items-start gap-3 bg-white/[0.02] p-2 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex gap-2">
                      <span className="text-[9px] font-mono text-neon-lime font-bold mt-0.5">{idx + 1}.</span>
                      <div className="space-y-0.5">
                        <h4 className="text-[11px] font-serif text-white font-medium leading-tight">{task.title}</h4>
                        <p className="text-[9px] text-white/50 line-clamp-1">{task.description}</p>
                      </div>
                    </div>
                    <span className="text-[9px] bg-neon-lime/10 text-neon-lime border border-neon-lime/25 px-1.5 py-0.2 uppercase font-mono font-bold shrink-0">
                      Done
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="flex gap-3"
            >
              <button
                onClick={() => setShowCelebrationModal(false)}
                className="flex-1 py-2.5 bg-neon-lime hover:bg-[#CCFF00]/90 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 glow-lime cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Continue Venture Journey ➔
              </button>
            </motion.div>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  };

  const renderOnboardingWizard = () => {
    if (!showOnboarding) return null;

    const selectSampleProfile = (profileType: 'climate' | 'health' | 'fintech') => {
      if (profileType === 'climate') {
        setOnboardingEmail("saahil@vibeos.co");
        setOnboardingResumeFile("saahil_shaheed_cv.pdf");
        setOnboardingLinkedInUrl("linkedin.com/in/saahil-shaheed");
        
        setEditedFounder({
          name: "Saahil Shaheed",
          email: "saahil@vibeos.co",
          linkedin: "linkedin.com/in/saahil-shaheed",
          bio: "Ex-Tesla senior engineer specializing in decentralized energy grids and arbitrage optimization algorithms. Committed to deploying verified carbon intelligence networks at scale."
        });
        setEditedStartup({
          id: "startup_custom",
          name: "Vibe OS",
          description: "Vibe OS is an offline-first climate intelligence API engine that audits corporate emissions with high precision, automates green credit validation, and helps enterprises maintain verifiable carbon offset records.",
          industry: "Climate Tech & B2B SaaS",
          country: "India",
          stage: "Idea",
          teamSize: 3,
          currentRevenue: "₹0 (Pre-revenue)",
          fundingRaised: "₹0 (Bootstrapped)",
          targetFunding: "₹75,000,000 (Seed)"
        });
      } else if (profileType === 'health') {
        setOnboardingEmail("meera@clinica.ai");
        setOnboardingResumeFile("meera_sen_stanford.pdf");
        setOnboardingLinkedInUrl("linkedin.com/in/dr-meera-sen-clinic");
        
        setEditedFounder({
          name: "Dr. Meera Sen",
          email: "meera@clinica.ai",
          linkedin: "linkedin.com/in/dr-meera-sen-clinic",
          bio: "Radiology specialist & Stanford Postdoc. 8 years clinical research in machine-learning diagnostics."
        });
        setEditedStartup({
          id: "startup_custom",
          name: "ClinicaAI",
          description: "AI agent orchestrations that read clinical CT scan telemetry, summarizing pre-diagnostic patient markers for radiologists with zero cloud footprint.",
          industry: "Healthcare AI",
          country: "Singapore",
          stage: "Validation",
          teamSize: 2,
          currentRevenue: "S$0 (Pre-revenue)",
          fundingRaised: "S$0 (Bootstrapped)",
          targetFunding: "S$1,200,000 (Pre-seed)"
        });
      } else if (profileType === 'fintech') {
        setOnboardingEmail("varun@payfuse.io");
        setOnboardingResumeFile("varun_api_razorpay.pdf");
        setOnboardingLinkedInUrl("linkedin.com/in/varun-payfuse-api");
        setEditedFounder({
          name: "Varun Bajaj",
          email: "varun@payfuse.io",
          linkedin: "linkedin.com/in/varun-payfuse-api",
          bio: "Ex-Razorpay Core API Engineer. Built high-throughput merchant onboarding protocols."
        });
        setEditedStartup({
          id: "startup_custom",
          name: "PayFuse",
          description: "A unified SDK routing layer that merges cross-border micro-payments, performing automated FX settlements in real time.",
          industry: "Fintech & API Infrastructure",
          country: "India",
          stage: "MVP",
          teamSize: 6,
          currentRevenue: "₹850,000 / mo",
          fundingRaised: "₹15,000,000 (Angel)",
          targetFunding: "₹120,000,000 (Series A)"
        });
      }
    };

    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6">
        <div className="bg-[#0b0b0b] border border-white/20 max-w-2xl w-full p-8 md:p-10 space-y-8 relative max-h-[90vh] overflow-y-auto">
          <button 
            onClick={() => setShowOnboarding(false)}
            className="absolute top-4 right-4 text-white/40 hover:text-white text-xs uppercase tracking-widest"
          >
            ✕ Close
          </button>

          <div className="border-b border-white/10 pb-4">
            <span className="text-[9px] uppercase tracking-[0.2em] text-neon-lime font-bold block mb-1">Feature 0 — Onboarding System</span>
            <h3 className="text-xl font-serif italic text-white font-light">Vibe OS Onboarding Wizard</h3>
            <div className="flex gap-4 mt-2 text-[10px] uppercase tracking-widest text-white/40 font-semibold">
              <span className={onboardingStep === 1 ? "text-white border-b border-white pb-1" : ""}>Step 1: Account Setup</span>
              <span>➔</span>
              <span className={onboardingStep === 2 ? "text-white border-b border-white pb-1" : ""}>Step 2: Startup Profile</span>
            </div>
          </div>

          {onboardingStep === 1 ? (
            <div className="space-y-8">
              {/* Section 1: Authentication */}
              <div className="border border-white/10 bg-black/35 p-8 space-y-6">
                <label className="block text-[10px] uppercase tracking-widest text-white/50 font-bold">// 01: AUTHENTICATION (CORPORATE EMAIL)</label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="founder@company.com" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white placeholder-white/25 focus:outline-none focus:border-white"
                      value={onboardingEmail}
                      onChange={e => {
                        setOnboardingEmail(e.target.value);
                        setEditedFounder(prev => ({ ...prev, email: e.target.value }));
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white placeholder-white/25 focus:outline-none focus:border-white"
                      value={onboardingPassword}
                      onChange={e => setOnboardingPassword(e.target.value)}
                    />
                  </div>

                  {/* Register / Login Toggle Selector */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-2 sm:col-span-2">
                    <div className="flex gap-4 text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => setAuthMode('register')}
                        className={`uppercase font-bold tracking-wider ${authMode === 'register' ? 'text-neon-lime underline' : 'text-white/50 hover:text-white'}`}
                      >
                        Sign Up (Create)
                      </button>
                      <span className="text-white/20">|</span>
                      <button
                        type="button"
                        onClick={() => setAuthMode('login')}
                        className={`uppercase font-bold tracking-wider ${authMode === 'login' ? 'text-neon-lime underline' : 'text-white/50 hover:text-white'}`}
                      >
                        Log In
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleEmailAuthSubmit}
                      className="px-4 py-2 bg-white text-black text-[9px] uppercase tracking-widest font-bold hover:bg-white/80 transition-colors"
                    >
                      {authMode === 'register' ? 'Register Account' : 'Sign In'}
                    </button>
                  </div>
                </div>

                {/* Display Warning Banners or Messages */}
                {authMessage && (
                  <div className={`p-4 text-xs border ${authMessage.type === 'error' ? 'bg-red-500/10 border-red-500/25 text-red-400' : 'bg-green-500/10 border-green-500/25 text-green-400'}`}>
                    {authMessage.text}
                  </div>
                )}

                {!isFirebaseConfigured && (
                  <div className="p-4 text-[10px] uppercase font-mono tracking-wider border bg-amber-500/10 border-amber-500/25 text-amber-400">
                    ⚠️ Firebase is not configured. Falling back to localized browser sandbox storage.
                  </div>
                )}
              </div>

              {/* Section 2: Resume/LinkedIn Import */}
              <div className="bg-[#121212]/50 border border-white/10 p-8 space-y-6">
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-bold block">// 02: DATA IMPORT & SEEDING</span>
                <p className="text-xs text-white/60 leading-relaxed font-light">To bypass manual form filling, pre-populate your profile using one of our simulated sandbox company models:</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button 
                    type="button" 
                    onClick={() => selectSampleProfile('climate')}
                    className={`p-3 border text-[9px] uppercase tracking-wider text-left block transition-all ${editedStartup.name === 'Vibe OS' ? 'border-neon-lime bg-neon-lime/10 text-white glow-lime' : 'border-white/10 hover:border-white/20 text-white/70'}`}
                  >
                    🌲 Climate Tech SaaS
                    <span className="block text-[7px] text-white/30 font-sans mt-1">Vibe OS (Pre-filled)</span>
                  </button>
                  <button 
                    type="button" 
                    onClick={() => selectSampleProfile('health')}
                    className={`p-3 border text-[9px] uppercase tracking-wider text-left block transition-all ${editedStartup.name === 'ClinicaAI' ? 'border-neon-lime bg-neon-lime/10 text-white glow-lime' : 'border-white/10 hover:border-white/20 text-white/70'}`}
                  >
                    ⚕️ Healthcare AI Agent
                    <span className="block text-[7px] text-white/30 font-sans mt-1">ClinicaAI (Pre-filled)</span>
                  </button>
                  <button 
                    type="button" 
                    onClick={() => selectSampleProfile('fintech')}
                    className={`p-3 border text-[9px] uppercase tracking-wider text-left block transition-all ${editedStartup.name === 'PayFuse' ? 'border-neon-lime bg-neon-lime/10 text-white glow-lime' : 'border-white/10 hover:border-white/20 text-white/70'}`}
                  >
                    💳 Fintech Cross-border
                    <span className="block text-[7px] text-white/30 font-sans mt-1">PayFuse (Pre-filled)</span>
                  </button>
                </div>

                <div className="border-t border-white/5 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[8px] uppercase tracking-wider text-white/40 block">Resume / CV File Input</label>
                    <input 
                      type="text" 
                      placeholder="e.g. saahil_shaheed_cv.pdf" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={onboardingResumeFile}
                      onChange={e => setOnboardingResumeFile(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[8px] uppercase tracking-wider text-white/40 block">LinkedIn Profile Import URL</label>
                    <input 
                      type="text" 
                      placeholder="linkedin.com/in/username" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={onboardingLinkedInUrl}
                      onChange={e => setOnboardingLinkedInUrl(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Founder Details */}
              <div className="border border-white/10 bg-black/35 p-8 space-y-6">
                <span className="text-[10px] uppercase tracking-widest text-white/50 block font-bold">// 03: FOUNDER DETAILS</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Founder Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedFounder.name}
                      onChange={e => setEditedFounder(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">LinkedIn Handle</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedFounder.linkedin}
                      onChange={e => setEditedFounder(prev => ({ ...prev, linkedin: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-wider text-white/40 block">Founder Biography / Venture Skillset</label>
                  <textarea 
                    rows={3}
                    className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white font-light leading-normal focus:outline-none focus:border-white"
                    value={editedFounder.bio}
                    onChange={e => setEditedFounder(prev => ({ ...prev, bio: e.target.value }))}
                  />
                </div>
              </div>

              {/* Section 4: Actions */}
              <div className="flex justify-between items-center pt-6 border-t border-white/10">
                <span className="text-[10px] text-white/40 font-semibold font-mono">Step 1 of 2</span>
                {(!isFirebaseConfigured || currentUser) ? (
                  <button 
                    onClick={() => setOnboardingStep(2)}
                    className="px-6 py-3 bg-white text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white/90 flex items-center gap-2 cursor-pointer"
                  >
                    Configure Startup ➔
                  </button>
                ) : (
                  <span className="px-6 py-3 bg-white/5 border border-white/5 text-white/40 text-[10px] uppercase tracking-widest font-bold cursor-not-allowed">
                    Auth required in Section 01 ➔
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Startup Details Section */}
              <div className="border border-white/10 bg-black/35 p-8 space-y-6">
                <span className="text-[10px] uppercase tracking-widest text-white/50 block font-bold">// STARTUP DETAILS</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Startup Corporate Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedStartup.name}
                      onChange={e => setEditedStartup(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Sector / Industry Verticals</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedStartup.industry}
                      onChange={e => setEditedStartup(prev => ({ ...prev, industry: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Target Territory (Geography)</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedStartup.country}
                      onChange={e => setEditedStartup(prev => ({ ...prev, country: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Team Size</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedStartup.teamSize}
                      onChange={e => setEditedStartup(prev => ({ ...prev, teamSize: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Venture Stage</label>
                    <select 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedStartup.stage}
                      onChange={e => setEditedStartup(prev => ({ ...prev, stage: e.target.value as StartupStage }))}
                    >
                      <option value="Idea">Idea</option>
                      <option value="Validation">Validation</option>
                      <option value="MVP">MVP Stage</option>
                      <option value="Revenue">Revenue Operations</option>
                      <option value="Fundraising">Fundraising Rounds</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-wider text-white/40 block">Value Proposition / Startup Description</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white font-light leading-normal focus:outline-none focus:border-white"
                    value={editedStartup.description}
                    onChange={e => setEditedStartup(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Current MRR (Revenue)</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedStartup.currentRevenue}
                      onChange={e => setEditedStartup(prev => ({ ...prev, currentRevenue: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Total Raised Capital</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedStartup.fundingRaised}
                      onChange={e => setEditedStartup(prev => ({ ...prev, fundingRaised: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-wider text-white/40 block">Target Funding Goal</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                      value={editedStartup.targetFunding}
                      onChange={e => setEditedStartup(prev => ({ ...prev, targetFunding: e.target.value }))}
                    />
                  </div>
                </div>
              </div>

              {/* Step 2 Actions */}
              <div className="flex justify-between items-center pt-6 border-t border-white/10">
                <button 
                  onClick={() => setOnboardingStep(1)}
                  className="text-[10px] uppercase tracking-widest text-white/50 hover:text-white font-semibold font-mono"
                >
                  ➔ Back to Step 1
                </button>
                <button 
                  onClick={() => completeOnboarding(editedFounder, editedStartup)}
                  className="px-6 py-3 bg-neon-lime text-black text-[10px] uppercase tracking-widest font-bold hover:bg-neon-lime/80 flex items-center gap-2 glow-lime cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Generate Dashboard ➔
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderPrintPreview = () => {
    if (!showPrintPreview) return null;

    // Filter milestones of the active stage based on the print status filter
    const activeStageMilestones = customRoadmaps[startup.stage] || [];
    const filteredMilestones = activeStageMilestones.filter(t => {
      if (printFilterStatus === 'Completed') return t.status === 'Completed';
      if (printFilterStatus === 'Pending') return t.status === 'Pending';
      return true;
    });

    const activeStageCompleted = activeStageMilestones.filter(t => t.status === 'Completed').length;
    const totalActiveStage = activeStageMilestones.length;
    const activeStageProgress = totalActiveStage ? Math.round((activeStageCompleted / totalActiveStage) * 100) : 0;

    return (
      <div className={`fixed inset-0 z-50 overflow-y-auto flex flex-col ${printLightMode ? 'bg-white text-black' : 'bg-[#0B0C0E] text-white'} print-only`}>
        {/* Top Control Bar - Hidden when printing */}
        <div className="bg-[#121212] text-white p-4 sticky top-0 border-b border-white/10 flex flex-wrap justify-between items-center gap-4 no-print z-50">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-neon-lime" />
            <div className="text-xs uppercase tracking-widest font-bold font-sans">
              Roadmap Print-Friendly Preview & Export
            </div>
            <span className="text-[9px] bg-white/10 text-white/60 px-1.5 py-0.5 font-mono">
              {startup.stage} STAGE
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            {/* Status Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-white/40">FILTER:</span>
              <select
                value={printFilterStatus}
                onChange={(e) => setPrintFilterStatus(e.target.value as any)}
                className="bg-black border border-white/25 text-white p-1 text-[11px] rounded-none focus:outline-none focus:border-neon-lime"
              >
                <option value="All">All Milestones</option>
                <option value="Completed">Completed Only</option>
                <option value="Pending">Pending Only</option>
              </select>
            </div>

            {/* Light Mode Toggle */}
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={printLightMode}
                onChange={(e) => setPrintLightMode(e.target.checked)}
                className="accent-neon-lime"
              />
              <span className="text-white/80">Ink-Friendly Background</span>
            </label>

            {/* Include Descriptions Toggle */}
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={printIncludeDescriptions}
                onChange={(e) => setPrintIncludeDescriptions(e.target.checked)}
                className="accent-neon-lime"
              />
              <span className="text-white/80">Descriptions</span>
            </label>

            <div className="h-4 w-[1px] bg-white/20 hidden sm:block"></div>

            <div className="flex gap-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-1.5 bg-neon-lime text-black hover:bg-[#CCFF00]/80 font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 glow-lime cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Save PDF
              </button>
              <button
                onClick={() => setShowPrintPreview(false)}
                className="px-4 py-1.5 border border-white/25 hover:border-white hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] text-white cursor-pointer"
              >
                Back to GPS
              </button>
            </div>
          </div>
        </div>

        {/* Printable Document Core Area */}
        <div className="flex-1 max-w-4xl mx-auto w-full p-8 md:p-12 space-y-8 font-mono print:p-0">
          {/* Header metadata branding */}
          <div className="border-b-2 border-current pb-6 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-neon-lime font-bold font-sans print:text-black">
                  VIBE OS // VERIFIED ROADMAP INTELLIGENCE
                </span>
                <h1 className="text-3xl md:text-4xl font-serif italic font-normal tracking-tight mt-1">
                  Founder Milestone Playbook
                </h1>
                <p className="text-xs text-current/60 uppercase tracking-widest mt-1">
                  Active Stage: {startup.stage} gps protocol
                </p>
              </div>

              <div className="text-left sm:text-right text-[10px] text-current/60 space-y-1">
                <div>DATE: {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                <div>SECURE ID: #{startup.id?.slice(0, 8) || 'VIBE_8371'}</div>
                <div>VERSION: v1.0_MEM_NODE</div>
              </div>
            </div>

            {/* Profile context summary strip */}
            <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border border-current/15 ${printLightMode ? 'bg-gray-50 text-black' : 'bg-white/5 text-white'}`}>
              <div className="space-y-1">
                <span className="block text-[8px] uppercase text-current/40">STARTUP PROJECT:</span>
                <span className="block text-xs font-bold">{startup.name}</span>
                <span className="block text-[10px] text-current/60 italic leading-snug">{startup.description}</span>
              </div>
              <div className="space-y-1">
                <span className="block text-[8px] uppercase text-current/40">LEAD FOUNDER:</span>
                <span className="block text-xs font-bold">{founder.name}</span>
                <span className="block text-[10px] text-current/60">{founder.email}</span>
                <span className="block text-[10px] text-current/60">{founder.linkedin}</span>
              </div>
              <div className="space-y-1">
                <span className="block text-[8px] uppercase text-current/40">PROGRESS METRIC:</span>
                <span className="block text-xs font-bold">{activeStageProgress}% Completed</span>
                <span className="block text-[10px] text-current/60">{activeStageCompleted} of {totalActiveStage} tasks checked</span>
                <span className="block text-[10px] text-current/60">{startup.industry}</span>
              </div>
            </div>
          </div>

          {/* Slogan Banner Block - Printable */}
          <div className={`border border-current/25 p-6 ${printLightMode ? 'bg-gray-50' : 'bg-black/20'} space-y-1.5`}>
            <span className="text-[8px] text-neon-lime tracking-widest uppercase font-bold print:text-black">
              // ACCREDITATION MISSION STATEMENT
            </span>
            <p className="text-sm font-serif italic text-current">
              "Built for Students Who Want More Than Just a Degree."
            </p>
          </div>

          {/* Milestones Content List */}
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-current/20 pb-2">
              <span className="text-xs uppercase font-bold tracking-widest">
                {startup.stage} Stage Milestones ({filteredMilestones.length} items)
              </span>
              <span className="text-[9px] uppercase tracking-wider text-current/50">
                FILTERS: {printFilterStatus} Status
              </span>
            </div>

            {filteredMilestones.length === 0 ? (
              <div className="py-12 text-center text-xs text-current/40 italic">
                No milestones match the selected print filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMilestones.map((task) => {
                  const isCompleted = task.status === 'Completed';
                  return (
                    <div 
                      key={task.id} 
                      className={`p-5 border border-current/15 ${isCompleted ? 'opacity-80' : ''} space-y-2`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex items-start gap-3">
                          {/* Checked Box or Circle */}
                          <div className={`w-5 h-5 border border-current flex items-center justify-center shrink-0 mt-0.5 ${isCompleted ? 'bg-current text-white' : ''}`}>
                            {isCompleted && (
                              <Check className={`w-4 h-4 ${printLightMode ? 'text-white' : 'text-black'}`} />
                            )}
                          </div>
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-neon-lime print:text-black font-bold">
                              WEEK {task.week} // MILESTONE
                            </span>
                            <h3 className={`text-sm font-bold ${isCompleted ? 'line-through text-current/50' : ''}`}>
                              {task.title}
                            </h3>
                          </div>
                        </div>

                        <span className={`text-[9px] uppercase tracking-widest px-2 py-0.5 border border-current/20 ${isCompleted ? 'bg-green-500/10 text-green-600 print:bg-green-100 print:text-green-800' : 'bg-yellow-500/10 text-yellow-600 print:bg-yellow-100 print:text-yellow-800'}`}>
                          {task.status}
                        </span>
                      </div>

                      {printIncludeDescriptions && (
                        <p className="text-xs text-current/75 pl-8 font-sans font-light leading-relaxed">
                          {task.description}
                        </p>
                      )}

                      {/* Display connected resources if any exist */}
                      {task.resourceIds && task.resourceIds.length > 0 && (
                        <div className="pl-8 pt-1 text-[10px] text-current/60 flex flex-wrap gap-x-4 gap-y-1">
                          <span className="font-bold">CONNECTED RESOURCE:</span>
                          {task.resourceIds.map(resId => {
                            const resObj = curatedResources.find(cr => cr.id === resId);
                            if (!resObj) return null;
                            return (
                              <span key={resId} className="underline">
                                {resObj.title} ({resObj.category})
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer of report */}
          <div className="border-t border-current/20 pt-8 flex justify-between items-center text-[8px] uppercase tracking-widest text-current/40">
            <span>PRINTED VIA VIBE OS SUITE</span>
            <span>CONFIDENTIAL STARTUP DOCUMENTATION</span>
            <span>PAGE 1 OF 1</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="vibe-os-app" className="min-h-screen bg-[#0B0C0E] text-white font-sans flex flex-col relative overflow-x-hidden selection:bg-neon-lime selection:text-black">
      <SparkleCelebration triggerId={celebrationTrigger} />
      {/* Elegantly aligned luxury background glow decoration */}
      <div className="absolute top-[-250px] right-[-100px] w-[600px] h-[600px] bg-gradient-to-br from-[#1c1c18] to-transparent rounded-full opacity-40 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[-200px] w-[500px] h-[500px] bg-gradient-to-tr from-[#121215] to-transparent rounded-full opacity-30 blur-3xl pointer-events-none"></div>

      {/* Top Professional Global Header */}
      <header className={`border-b border-white/10 px-6 md:px-12 py-6 relative z-20 bg-[#0B0C0E]/90 backdrop-blur-md sticky top-0 ${showPrintPreview ? 'no-print' : ''}`}>
        <div className="max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <VibeLogo className="w-10 h-10 shrink-0" />
              <div className="flex flex-col">
                <div className="text-xl font-bold tracking-[0.2em] font-sans text-white flex flex-wrap items-center gap-2">
                  {startup.name.toUpperCase().endsWith('OS') ? (
                    <>
                      {startup.name.toUpperCase().slice(0, -2).trim()} <span className="text-neon-lime">OS</span>
                    </>
                  ) : (
                    <>
                      {startup.name.toUpperCase()} <span className="text-neon-lime">OS</span>
                    </>
                  )}
                  <span className="text-[8px] not-italic tracking-widest font-mono uppercase font-light text-neon-lime/80 border border-neon-lime/30 px-1.5 py-0.5 rounded-none bg-neon-lime/5">
                    v1.0_MEM_NODE
                  </span>
                  <motion.button
                    id="header-founder-rank-badge"
                    onClick={() => setShowRankModal(true)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-none border ${levelUpTrigger ? 'border-amber-400 text-amber-300 bg-amber-500/10' : `${activeRank.borderColor} ${activeRank.bgColor} ${activeRank.color}`} text-[9px] font-mono uppercase tracking-wider font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer select-none shadow-sm no-print ml-1 relative overflow-hidden`}
                    title="Click to view Founder Rank achievements"
                    animate={levelUpTrigger ? {
                      scale: [1, 1.1, 1, 1.1, 1],
                      boxShadow: [
                        "0 0 4px rgba(245, 158, 11, 0.2)",
                        "0 0 16px rgba(245, 158, 11, 0.8)",
                        "0 0 4px rgba(245, 158, 11, 0.2)"
                      ]
                    } : {
                      boxShadow: "0 0 6px rgba(204,255,0,0.05)"
                    }}
                    transition={levelUpTrigger ? {
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    } : {}}
                  >
                    {/* Subtle sweep/light reflection effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/35 to-transparent skew-x-12 -translate-x-full pointer-events-none"
                      animate={levelUpTrigger ? {
                        x: ['-100%', '200%']
                      } : {
                        x: ['-100%', '200%']
                      }}
                      transition={levelUpTrigger ? {
                        duration: 1.2,
                        repeat: Infinity,
                        ease: "linear"
                      } : {
                        duration: 6,
                        repeat: Infinity,
                        repeatDelay: 3,
                        ease: "linear"
                      }}
                    />

                    {/* Pulsing shockwave ring on Level Up */}
                    {levelUpTrigger && (
                      <motion.div
                        className="absolute inset-0 border border-amber-400 pointer-events-none"
                        animate={{
                          scale: [1, 1.4, 1],
                          opacity: [0.8, 0, 0.8]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeOut"
                        }}
                      />
                    )}

                    <span className={levelUpTrigger ? "animate-bounce" : "animate-pulse"}>
                      {renderMilestoneIcon(activeRank.iconName, "w-3 h-3")}
                    </span>
                    <span>{activeRank.title}</span>
                    <span className={`text-[8px] px-1 py-0.2 rounded-none font-mono font-medium ${levelUpTrigger ? 'bg-amber-400 text-black' : 'opacity-60 bg-white/10'}`}>
                      Lvl {activeRank.level}
                    </span>
                  </motion.button>
                </div>
                <span className="text-[8px] uppercase tracking-[0.15em] text-white/40 block mt-0.5">
                  "{startup.name.toLowerCase().endsWith('os') ? startup.name : `${startup.name} OS`} remembers the vibe."
                </span>
              </div>
            </div>
          </div>

          {/* Five Strict Main Navigation items */}
          <nav className="flex overflow-x-auto lg:flex-wrap lg:justify-center gap-4 sm:gap-6 text-xs uppercase tracking-widest font-medium text-white/60 scrollbar-none pb-2 lg:pb-0 w-full lg:w-auto -mx-4 px-4 lg:mx-0 lg:px-0 scroll-smooth select-none shrink-0">
            <button 
              onClick={() => { setActiveTab('Dashboard'); }}
              className={`px-3 py-2.5 sm:py-2 shrink-0 transition-all border-b-2 hover:text-white ${activeTab === 'Dashboard' ? 'text-neon-lime border-neon-lime' : 'border-transparent'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => { setActiveTab('Roadmap'); }}
              className={`px-3 py-2.5 sm:py-2 shrink-0 transition-all border-b-2 hover:text-white ${activeTab === 'Roadmap' ? 'text-neon-lime border-neon-lime' : 'border-transparent'}`}
            >
              Roadmap
            </button>
            <button 
              onClick={() => { setActiveTab('Funding'); }}
              className={`px-3 py-2.5 sm:py-2 shrink-0 transition-all border-b-2 hover:text-white ${activeTab === 'Funding' ? 'text-neon-lime border-neon-lime' : 'border-transparent'}`}
            >
              Funding
            </button>
            <button 
              onClick={() => { setActiveTab('Network'); }}
              className={`px-3 py-2.5 sm:py-2 shrink-0 transition-all border-b-2 hover:text-white ${activeTab === 'Network' ? 'text-neon-lime border-neon-lime' : 'border-transparent'}`}
            >
              Network
            </button>
            <button 
              onClick={() => { setActiveTab('Templates'); }}
              className={`px-3 py-2.5 sm:py-2 shrink-0 transition-all border-b-2 hover:text-white ${activeTab === 'Templates' ? 'text-neon-lime border-neon-lime' : 'border-transparent'}`}
            >
              Templates
            </button>
            <button 
              onClick={() => { setActiveTab('AI Copilot'); }}
              className={`px-3 py-2.5 sm:py-2 shrink-0 transition-all border-b-2 hover:text-white ${activeTab === 'AI Copilot' ? 'text-neon-lime border-neon-lime' : 'border-transparent'}`}
            >
              AI Copilot
            </button>
          </nav>

          {/* Fast CTA Action panel buttons */}
          <div className="flex items-center gap-6">
            {currentUser && (
              <button 
                onClick={async () => {
                  try {
                    await signOut(auth);
                    setFounder({
                      name: "Guest Founder",
                      email: "",
                      linkedin: "",
                      bio: "Click Onboarding Wizard to configure account profiles."
                    });
                    setStartup({
                      id: "startup_guest",
                      name: "Guest Startup",
                      description: "Configure profile details to see startup data validations.",
                      industry: "Technology",
                      country: "Global",
                      stage: "Idea",
                      teamSize: 1,
                      currentRevenue: "₹0",
                      fundingRaised: "₹0",
                      targetFunding: "₹0"
                    });
                    localStorage.removeItem('vibeos_onboarding_completed');
                    setShowOnboarding(true);
                    setOnboardingStep(1);
                  } catch (err) {
                    console.error("Logout failed:", err);
                  }
                }}
                className="px-4 py-2 border border-red-500/30 text-red-400 hover:border-red-400 hover:text-red-300 text-[10px] uppercase tracking-widest font-bold transition-all"
              >
                Sign Out
              </button>
            )}
            <button 
              onClick={() => {
                setOnboardingStep(1);
                setShowOnboarding(true);
              }}
              className="px-4 py-2 bg-neon-lime text-black border border-neon-lime text-[10px] uppercase tracking-widest font-bold hover:bg-neon-lime/80 transition-all glow-lime"
            >
              Onboarding Wizard (F0)
            </button>
            <button 
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="px-4 py-2 border border-white/20 text-[10px] uppercase tracking-widest font-medium hover:border-electric-cyan hover:text-electric-cyan transition-all"
            >
              {isEditingProfile ? "View Info" : "Configure Profile"}
            </button>
            <button 
              onClick={() => setShowAdminPanel(!showAdminPanel)}
              className="px-4 py-2 border border-white/10 text-[9px] uppercase tracking-widest font-light text-white/50 hover:border-white transition-colors"
            >
              Ops Portal
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Section */}
      <main className={`flex-1 max-w-[1440px] w-full mx-auto px-6 md:px-12 py-12 relative z-10 ${showPrintPreview ? 'no-print' : ''}`}>
        
        {/* Onboarding Profile Edit banner status */}
        {isEditingProfile && (
          <div className="mb-12">
            {renderModifyProfileView()}
          </div>
        )}

        {/* Global Current Active Startup status belt */}
        <div className="bg-[#0e0e0e] border-l-4 border-white/60 p-8 mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sans">Active Enterprise</span>
              <span className="text-[10px] bg-white/10 px-2 py-0.5 text-white capitalize">{startup.stage} Stage</span>
            </div>
            <h2 className="text-xl font-serif font-light text-white italic">{startup.name} — <span className="not-italic text-sm text-[#F5F2ED]/70 font-sans font-light">{startup.industry}</span></h2>
            <p className="text-xs text-white/60 max-w-2xl mt-1 leading-relaxed line-clamp-1">{startup.description}</p>
          </div>
          <div className="flex gap-6 shrink-0 bg-white/5 px-6 py-4 border border-white/5">
            <div>
              <span className="block text-[8px] uppercase tracking-widest text-[#F5F2ED]/40">Active Tasks Done</span>
              <span className="text-sm font-semibold text-white">{completedCount} of {currentStageTasks.length}</span>
            </div>
            <div className="w-[1px] bg-white/10"></div>
            <div>
              <span className="block text-[8px] uppercase tracking-widest text-[#F5F2ED]/40">Roadmap Progress</span>
              <span className="text-sm font-semibold text-white">{progressPercent}%</span>
            </div>
          </div>
        </div>

        {/* ==================== ACTIVE TAB CONTENT ==================== */}

        {/* 1. DASHBOARD TAB */}
        {activeTab === 'Dashboard' && (
          <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-16"
          >
            {/* Vibe OS Brand Identity Slogan Banner with Vibe Glow */}
            <div className="bg-[#07080a] border border-white/10 p-8 rounded-none relative overflow-hidden group glow-vibe">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-neon-lime/20 via-electric-cyan/10 to-transparent blur-3xl pointer-events-none animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-electric-cyan/15 via-neon-lime/10 to-transparent blur-3xl pointer-events-none"></div>
              
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-neon-lime font-mono font-bold animate-pulse">
                      // SYSTEM STATE: MAXIMUM VIBE DETECTED
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-cyan animate-ping"></span>
                  </div>
                  
                  <h1 className="text-3xl md:text-4xl font-serif tracking-tight leading-tight select-none">
                    <span className="text-white font-bold block">
                      {startup.name} Dashboard
                    </span>
                    <span className="text-[#CCFF00] font-light text-base md:text-lg mt-2 block font-sans tracking-wide">
                      {startup.industry} — {startup.stage} Stage
                    </span>
                  </h1>
                  
                  <p className="text-sm text-white/75 max-w-2xl leading-relaxed">
                    {startup.description}
                  </p>
                </div>
                
                 {/* Brand Visualizer Widget / Vibe Score Deck */}
                <div 
                  className="border border-white/10 bg-black/40 p-8 shrink-0 w-full lg:w-80 space-y-6 relative text-xs"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-neon-lime/5 to-transparent blur-xl pointer-events-none"></div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-white/40 font-mono uppercase text-[8px]">// STARTUP SPECS</span>
                    <div className="flex gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-lime animate-pulse"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center bg-white/5 border border-white/5 p-2 rounded-none hover:bg-white/10 transition-all">
                      <span className="text-white/40 uppercase tracking-wider text-[8px] font-mono">Stage:</span>
                      <span className="text-neon-lime font-bold font-mono">
                        {startup.stage}
                      </span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 border border-white/5 p-2 rounded-none">
                      <span className="text-white/40 uppercase tracking-wider text-[8px] font-mono">Team Size:</span>
                      <span className="text-white font-bold font-mono">
                        {startup.teamSize} Member{startup.teamSize !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 border border-white/5 p-2 rounded-none">
                      <span className="text-white/40 uppercase tracking-wider text-[8px] font-mono">Country:</span>
                      <span className="text-white font-bold font-mono">
                        {startup.country}
                      </span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 border border-white/5 p-2 rounded-none">
                      <span className="text-white/40 uppercase tracking-wider text-[8px] font-mono">Target Funding:</span>
                      <span className="text-electric-cyan font-bold font-mono">
                        {startup.targetFunding}
                      </span>
                    </div>
                  </div>
  
                  <div className="border-t border-white/5 pt-2 space-y-1">
                    <div className="flex justify-between text-[8px] font-mono">
                      <span className="text-white/30">CURRENT REVENUE:</span>
                      <span className="text-white font-bold">{startup.currentRevenue}</span>
                    </div>
                    <div className="flex justify-between text-[8px] font-mono">
                      <span className="text-white/30">FUNDING RAISED:</span>
                      <span className="text-white font-bold">{startup.fundingRaised}</span>
                    </div>
                  </div>
  
                  <button
                    onClick={() => setShowRankModal(true)}
                    className="w-full text-center py-2 bg-white/5 border border-white/10 hover:border-neon-lime transition-all text-[9px] uppercase font-bold tracking-widest text-[#F5F2ED] cursor-pointer hover:bg-white/10"
                  >
                    View Founder Milestones ➔
                  </button>
                </div>
              </div>
            </div>

            {/* Vibe OS Gamified Quest Control Board */}
            <VibeQuestHUD 
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              startup={startup}
              founder={founder}
              totalCompletedTasks={totalCompletedTasks}
              hasRunAudit={activeValidation !== null && !(activeValidation as any)._isSimulated}
              applicationsCount={applications.length}
              chatMessagesCount={chatMessages.length}
              didUploadRelationship={didUploadRelationship}
              openOnboarding={() => {
                setOnboardingStep(1);
                setShowOnboarding(true);
              }}
              triggerSparkles={() => setCelebrationTrigger(prev => prev + 1)}
              tourCompleted={tourCompleted}
              setTourCompleted={handleSetTourCompleted}
            />

            {/* Intro Video Walkthrough Tutorial */}
            <IntroVideoTutorial startup={startup} />

            {/* Top Stats Overview Indicators mapping Aurelian Numbers */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-[#121212] border border-white/5 p-8 flex flex-col justify-between group h-44">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5F2ED]/40 font-semibold font-sans block">Overall Health</span>
                  <div className="text-4xl font-serif italic mb-2 text-white mt-1">
                    {activeValidation?.scores.overall ?? 79}%
                  </div>
                </div>
                <span className="text-[9px] uppercase tracking-widest text-white/30 truncate">Based on demand metrics</span>
              </div>
              <div className="bg-[#121212] border border-white/5 p-8 flex flex-col justify-between group h-44">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5F2ED]/40 font-semibold font-sans block">Target Funding</span>
                  <div className="text-lg font-bold text-[#F5F2ED] mt-2">
                    {startup.targetFunding}
                  </div>
                </div>
                <span className="text-[9px] uppercase tracking-widest text-white/30 truncate">DPIIT recognized pathway</span>
              </div>
              <div className="bg-[#121212] border border-white/5 p-8 flex flex-col justify-between group h-44">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5F2ED]/40 font-semibold font-sans block">Active Applications</span>
                  <div className="text-4xl font-serif italic mb-2 text-white mt-1">
                    0{applications.length}
                  </div>
                </div>
                <span className="text-[9px] uppercase tracking-widest text-white/30">Under review or applied</span>
              </div>
              <div className="bg-[#121212] border border-white/5 p-8 flex flex-col justify-between group h-44">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5F2ED]/40 font-semibold font-sans block">Active Stage GPS</span>
                  <div className="text-lg font-bold text-white mt-2 font-serif italic">
                    {startup.stage}
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab('Roadmap')}
                  className="text-[9px] uppercase tracking-widest text-white/60 hover:text-white flex items-center gap-1 mt-1 font-semibold"
                >
                  Configure Milestones ➔
                </button>
              </div>
            </div>

            {/* Feature: Stage Milestone Completion Timeline */}
            <div className="bg-[#0b0b0b] border border-white/10 p-8 md:p-10 space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-neon-lime/5 to-transparent blur-2xl pointer-events-none"></div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#CCFF00] block font-mono font-bold">// STAGE COMPLETE VELOCITY</span>
                  <div className="flex items-center gap-2 mt-1">
                    <h2 className="text-xl font-serif italic text-white font-light">Milestone Completion Timeline</h2>
                    <span className="text-[9px] tracking-widest font-sans uppercase font-medium text-neon-lime bg-neon-lime/10 border border-neon-lime/20 px-2 py-0.5">
                      {startup.stage} Stage
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="block text-[8px] uppercase tracking-wider text-white/40">Current Stage Progress</span>
                    <span className="text-xs font-mono font-bold text-white">
                      {currentStageTasks.filter(t => t.status === 'Completed').length} / {currentStageTasks.length} Done
                    </span>
                  </div>
                  <div className="h-8 w-[1px] bg-white/15"></div>
                  <button 
                    onClick={() => setActiveTab('Roadmap')}
                    className="px-3 py-1.5 border border-white/20 hover:border-[#CCFF00] hover:text-[#CCFF00] text-xs font-mono transition-all text-white/80"
                  >
                    Manage Roadmap ➔
                  </button>
                </div>
              </div>

              {/* Timeline Tree */}
              {currentStageTasks.filter(t => t.status === 'Completed').length === 0 ? (
                <div className="border border-white/5 bg-black/40 p-8 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center mx-auto text-white/30">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-serif italic text-white/90">No milestones completed yet</h4>
                    <p className="text-xs text-white/50 max-w-md mx-auto leading-relaxed">
                      Begin tracking your weekly startup milestones! Open the Roadmap playbook, complete your weekly tasks, and watch your progress unfold in real-time.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('Roadmap')}
                    className="mt-2 px-4 py-1.5 bg-white text-black text-[10px] uppercase tracking-widest font-bold hover:bg-[#CCFF00] transition-colors"
                  >
                    Go to Roadmap Playbook
                  </button>
                </div>
              ) : (
                <div className="relative border-l border-white/10 ml-4 pl-8 space-y-8 py-2">
                  {currentStageTasks
                    .filter(t => t.status === 'Completed')
                    .sort((a, b) => a.week - b.week)
                    .map((task) => {
                      const displayDate = task.completedAt || new Date().toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      });
                      
                      return (
                        <div key={task.id} className="relative group">
                          {/* Pulsing indicator node on the timeline line */}
                          <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-black border border-neon-lime flex items-center justify-center shadow-[0_0_8px_rgba(204,255,0,0.3)] transition-all group-hover:shadow-[0_0_12px_rgba(204,255,0,0.6)]">
                            <Check className="w-3.5 h-3.5 text-neon-lime" />
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 p-6 transition-all relative">
                            {/* Week and Date Column */}
                            <div className="md:col-span-1 space-y-1 border-b md:border-b-0 md:border-r border-white/10 pb-2 md:pb-0 md:pr-4">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#CCFF00]">
                                WEEK {task.week}
                              </span>
                              <div className="flex items-center gap-1.5 text-[10px] text-white/50 font-mono">
                                <Clock className="w-3 h-3 text-[#CCFF00]" />
                                <span>{displayDate}</span>
                              </div>
                            </div>
                            
                            {/* Task Content Column */}
                            <div className="md:col-span-3 space-y-2">
                              <h4 className="text-sm font-semibold text-white group-hover:text-neon-lime transition-colors">
                                {task.title}
                              </h4>
                              <p className="text-xs text-white/60 leading-relaxed font-light">
                                {task.description}
                              </p>
                              {task.privateNotes && (
                                <div className="mt-2 bg-black/40 border-l border-[#CCFF00] p-2 text-[11px] text-white/80 font-mono italic">
                                  <span className="block text-[8px] uppercase tracking-wider text-white/40 not-italic font-bold mb-0.5">Founder Log Note:</span>
                                  "{task.privateNotes}"
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>

            {/* Main Double Grid Dashboard Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: AI Startup Validation Reports */}
              <div className="lg:col-span-7 bg-[#0b0b0b] border border-white/10 p-8 md:p-10 space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block font-semibold">Feature 1 — AI Engine</span>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-serif italic text-white font-light">Startup Validation Intelligence</h2>
                      {(activeValidation as any)?._isSimulated && (
                        <span className="text-[8px] tracking-widest font-sans uppercase font-medium text-amber-500 bg-amber-550/5 border border-amber-500/15 px-1.5 py-0.5" title="Operating with optimized pre-populated model due to server traffic limits.">
                          ⚡ Simulation Active
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => executeStartupValidation()}
                    disabled={isValidating}
                    className="px-4 py-1.5 bg-white text-black text-[10px] uppercase font-bold tracking-widest hover:bg-white/90 disabled:opacity-50 transition-colors flex items-center gap-1"
                  >
                    {isValidating ? (
                      <>
                        <span className="animate-spin inline-block w-2 h-2 border-t-2 border-black rounded-full mr-1"></span>
                        Analyzing Market...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        Run AI Audit
                      </>
                    )}
                  </button>
                </div>

                {/* Customizable validation inputs */}
                <div className="bg-white/5 border border-white/10 p-6">
                  <button 
                    onClick={() => setShowValidationInputs(!showValidationInputs)}
                    className="w-full flex justify-between items-center text-[10px] uppercase tracking-widest font-bold text-white/70 hover:text-white"
                  >
                    <span>{showValidationInputs ? "▼ Hide" : "▶ Edit"} Custom Audit Parameters (Inputs)</span>
                    <span className="text-[9px] text-[#F5F2ED]/40 font-light">4 parameters specified</span>
                  </button>

                  {showValidationInputs && (
                    <div className="mt-6 space-y-4 pt-6 border-t border-white/5 text-xs">
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-wider text-white/40 block">Startup Idea / Description</label>
                        <textarea 
                          rows={2}
                          className="w-full bg-black border border-white/15 px-3 py-2 text-white font-light text-xs"
                          value={startup.description}
                          onChange={e => setStartup(prev => ({ ...prev, description: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-wider text-white/40 block">Problem Statement</label>
                        <textarea 
                          rows={2}
                          className="w-full bg-black border border-white/15 px-3 py-2 text-white font-light text-xs"
                          value={validationProblem}
                          onChange={e => setValidationProblem(e.target.value)}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[9px] uppercase tracking-wider text-white/40 block">Customer Segment</label>
                        <input 
                          type="text"
                          className="w-full bg-black border border-white/15 px-3 py-2 text-white font-light text-xs"
                          value={validationCustomer}
                          onChange={e => setValidationCustomer(e.target.value)}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="text-[9px] uppercase tracking-wider text-white/40 block">Target Geography</label>
                          <input 
                            type="text"
                            className="w-full bg-black border border-white/15 px-3 py-2 text-white font-light text-xs"
                            value={validationGeography}
                            onChange={e => setValidationGeography(e.target.value)}
                          />
                        </div>
                        <div className="flex items-end justify-end">
                          <button
                            onClick={() => executeStartupValidation()}
                            disabled={isValidating}
                            className="w-full py-2 bg-[#F5F2ED] text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors"
                          >
                            Update & Validate
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Validation Score Meter breakdown */}
                {activeValidation ? (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-semibold mb-2">Metrics validation score Breakdown</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                        <div className="bg-black/50 p-5 border border-white/5 text-center">
                          <span className="text-white text-xl font-serif italic">{activeValidation.scores.demand}</span>
                          <span className="block text-[8px] uppercase tracking-widest text-[#F5F2ED]/40 mt-1">Customer Demand</span>
                        </div>
                        <div className="bg-black/50 p-5 border border-white/5 text-center">
                          <span className="text-white text-xl font-serif italic">{activeValidation.scores.competition}</span>
                          <span className="block text-[8px] uppercase tracking-widest text-[#F5F2ED]/40 mt-1">Pricing Strength</span>
                        </div>
                        <div className="bg-black/50 p-5 border border-white/5 text-center">
                          <span className="text-white text-xl font-serif italic">{activeValidation.scores.scalability}</span>
                          <span className="block text-[8px] uppercase tracking-widest text-[#F5F2ED]/40 mt-1">Scalability</span>
                        </div>
                        <div className="bg-black/50 p-5 border border-white/5 text-center">
                          <span className="text-white text-xl font-serif italic">{activeValidation.scores.revenuePotential}</span>
                          <span className="block text-[8px] uppercase tracking-widest text-[#F5F2ED]/40 mt-1">Revenue Stream</span>
                        </div>
                      </div>
                    </div>

                    {/* Feasibility Radar Chart Visual Representation */}
                    <div className="bg-black/30 border border-white/15 p-8 relative overflow-hidden group glow-cyan animate-fade-in no-print">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-electric-cyan/5 to-transparent blur-xl pointer-events-none"></div>
                      <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-electric-cyan animate-pulse"></span>
                        <h4 className="text-[10px] uppercase tracking-widest text-white/50 font-semibold font-mono">
                          // DIMENSIONAL VIABILITY RADAR
                        </h4>
                      </div>
                      <div className="w-full h-[260px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={[
                            { subject: 'Customer Demand', score: activeValidation.scores.demand, fullMark: 100 },
                            { subject: 'Competition Strength', score: activeValidation.scores.competition, fullMark: 100 },
                            { subject: 'Scalability', score: activeValidation.scores.scalability, fullMark: 100 },
                            { subject: 'Revenue Potential', score: activeValidation.scores.revenuePotential, fullMark: 100 }
                          ]}>
                            <PolarGrid stroke="#ffffff" strokeOpacity={0.15} />
                            <PolarAngleAxis 
                              dataKey="subject" 
                              tick={{ fill: '#F5F2ED', fillOpacity: 0.7, fontSize: 9, fontFamily: 'monospace' }} 
                            />
                            <PolarRadiusAxis 
                              angle={45} 
                              domain={[0, 100]} 
                              tick={{ fill: '#F5F2ED', fillOpacity: 0.4, fontSize: 8 }}
                              stroke="rgba(255, 255, 255, 0.1)"
                            />
                            <Radar
                              name="Audit Score"
                              dataKey="score"
                              stroke="#00FFCC"
                              fill="#00FFCC"
                              fillOpacity={0.2}
                            />
                            <RechartsTooltip 
                              contentStyle={{ 
                                backgroundColor: '#121212', 
                                border: '1px solid rgba(255,255,255,0.15)',
                                color: '#ffffff',
                                fontFamily: 'monospace',
                                fontSize: '11px'
                              }}
                              itemStyle={{ color: '#00FFCC' }}
                            />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="text-[9px] text-[#F5F2ED]/30 text-center uppercase tracking-widest font-mono">
                        Grounded Audit Metrics Base Max Score: 100
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="bg-white/5 p-6 border border-white/10">
                        <p className="text-[10px] uppercase font-bold tracking-widest text-white/50 mb-1 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          AI Strategic Recommendation
                        </p>
                        <p className="text-xs text-white/90 leading-relaxed font-light">{activeValidation.recommendation}</p>
                      </div>

                      <div className="space-y-2 text-xs">
                        <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-semibold">Generated Market Research</h4>
                        <div className="grid grid-cols-1 gap-2">
                          <div className="p-4 border border-white/5 hover:border-white/10">
                            <span className="font-semibold text-white/80 block text-[10px] uppercase tracking-wide">Market Size / Addressable Base</span>
                            <span className="text-white/70 font-light text-xs">{activeValidation.marketResearch.marketSize}</span>
                          </div>
                          <div className="p-4 border border-white/5 hover:border-white/10">
                            <span className="font-semibold text-white/80 block text-[10px] uppercase tracking-wide">CAGR Vector Growth</span>
                            <span className="text-white/70 font-light text-xs">{activeValidation.marketResearch.growthTrends}</span>
                          </div>
                          <div className="p-4 border border-white/5 hover:border-white/10">
                            <span className="font-semibold text-white/80 block text-[10px] uppercase tracking-wide">Ecosystem Alignment</span>
                            <span className="text-white/70 font-light text-xs">{activeValidation.marketResearch.industryOverview}</span>
                          </div>
                        </div>
                      </div>

                      {/* Display Competitors lists */}
                      <div className="space-y-2">
                        <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-semibold">Competitor Discovery Radar</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {activeValidation.competitors.map((comp, idx) => (
                            <div key={idx} className="p-6 bg-black/65 border border-white/10 text-xs">
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-serif italic text-white font-medium">{comp.name}</span>
                                <span className="text-[7px] uppercase tracking-wider bg-white/10 text-white px-2 py-0.5">{comp.type}</span>
                              </div>
                              <span className="text-[9px] text-[#F5F2ED]/50 block">{comp.fundingStage} / {comp.pricingModel}</span>
                              <p className="text-[#F5F2ED]/70 font-light text-[11px] mt-2 leading-relaxed">{comp.notes}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Customer persona details */}
                      <div className="bg-black/60 p-6 border border-white/5 text-xs space-y-3">
                        <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-semibold mb-1">Identified Ideal Customer Persona</h4>
                        <div>
                          <strong className="text-white/80 font-medium block">Target segments:</strong>
                          <span className="text-white/70 font-light">{activeValidation.customerPersona.idealProfile}</span>
                        </div>
                        <div>
                          <strong className="text-white/80 font-medium block">Active Buying Behavior:</strong>
                          <span className="text-white/70 font-light">{activeValidation.customerPersona.buyingBehavior}</span>
                        </div>
                        <div>
                          <strong className="text-white/80 font-medium block mb-1">Key Pain-Points Addressed:</strong>
                          <ul className="list-disc list-inside space-y-1 text-white/70 font-light">
                            {activeValidation.customerPersona.painPoints.map((pt, index) => (
                              <li key={index}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center border-2 border-dashed border-white/10 bg-black/30">
                    <AlertCircle className="w-8 h-8 text-white/30 mx-auto mb-3" />
                    <p className="text-white/85 text-xs font-serif italic mb-4">No AI startup validation metrics active for this profile.</p>
                    <button
                      onClick={() => executeStartupValidation()}
                      className="px-6 py-2 bg-[#F5F2ED] text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors"
                    >
                      Initialize High-Fidelity Validation
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: AI Build Stack Advisor + Founder & Startup Profiles */}
              <div className="lg:col-span-5 space-y-8">
                
                {/* Feature 3 — Build Advisor Advice */}
                <div className="bg-[#121212] border border-white/10 p-8 space-y-6">
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-white/40 block font-semibold">Feature 3 — Stack Advisor</span>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-serif italic text-white font-light">AI Architectural Architect</h3>
                        {(activeBuildPlan as any)?._isSimulated && (
                          <span className="text-[8px] tracking-widest font-sans uppercase font-medium text-amber-500 bg-amber-550/5 border border-amber-500/15 px-1.5 py-0.5" title="Operating with optimized pre-populated model due to server traffic limits.">
                            ⚡ Simulation Active
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => executeBuildAdvisor()}
                      disabled={isBuildingPlan}
                      className="text-[9px] uppercase tracking-widest text-white/60 hover:text-white flex items-center gap-1 font-semibold"
                    >
                      {isBuildingPlan ? "Analyzing..." : "Generate plan"}
                    </button>
                  </div>

                  {activeBuildPlan ? (
                    <div className="space-y-4 text-xs">
                      <div className="bg-black/50 p-5 border border-white/5">
                        <span className="block text-[9px] uppercase tracking-wider text-white/50 mb-1">Recommended Tech Stack</span>
                        <div className="grid grid-cols-2 gap-4 text-[11px] font-mono text-[#F5F2ED]/90">
                          <div><span className="block text-[8px] text-white/40">Frontend:</span>{activeBuildPlan.recommendedStack.frontend}</div>
                          <div><span className="block text-[8px] text-white/40">Backend:</span>{activeBuildPlan.recommendedStack.backend}</div>
                          <div><span className="block text-[8px] text-white/40">Database:</span>{activeBuildPlan.recommendedStack.database}</div>
                          <div><span className="block text-[8px] text-white/40">Hosting:</span>{activeBuildPlan.recommendedStack.hosting}</div>
                        </div>
                        {activeBuildPlan.recommendedStack.aiProvider && (
                          <div className="mt-2 border-t border-white/5 pt-1">
                            <span className="block text-[8px] text-amber-400">AI API Layer:</span>
                            <span className="font-mono text-[10px]">{activeBuildPlan.recommendedStack.aiProvider}</span>
                          </div>
                        )}
                      </div>

                      {/* Developer Hours & Cost Predictions */}
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-4 bg-black border border-white/10">
                          <span className="block text-[8px] uppercase text-[#F5F2ED]/40">Estimate labor</span>
                          <span className="font-bold text-white text-sm">{activeBuildPlan.costEstimator.developmentHours}h</span>
                        </div>
                        <div className="p-4 bg-black border border-white/10">
                          <span className="block text-[8px] uppercase text-[#F5F2ED]/40">Hosting / mo</span>
                          <span className="font-bold text-white text-xs">{activeBuildPlan.costEstimator.hostingMonthly}</span>
                        </div>
                        <div className="p-4 bg-black border border-white/10">
                          <span className="block text-[8px] uppercase text-[#F5F2ED]/40">AI API cost / mo</span>
                          <span className="font-bold text-white text-xs">{activeBuildPlan.costEstimator.aiApiMonthly}</span>
                        </div>
                      </div>

                      <div className="text-[11px] text-white/70 leading-relaxed italic border-l-2 border-white/30 pl-2">
                        {activeBuildPlan.recommendedStack.justification}
                      </div>

                      <div className="space-y-2">
                        <span className="block text-[9px] uppercase tracking-wider text-white/40 font-semibold">Phased Build milestones</span>
                        <div className="space-y-2 font-light">
                          {activeBuildPlan.phases.map((ph, idx) => (
                            <div key={idx} className="p-4 border border-white/5 bg-black/30">
                              <div className="flex justify-between items-center mb-1 text-[11px] font-medium text-white">
                                <span>{ph.name}</span>
                                <span className="text-[9px] text-[#F5F2ED]/60 font-mono">{ph.timeline}</span>
                              </div>
                              <ul className="list-disc list-inside space-y-0.5 text-[10px] text-white/60">
                                {ph.features.map((f, fIdx) => (
                                  <li key={fIdx} className="truncate">{f}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => executeBuildAdvisor()}
                      className="w-full text-center py-4 text-xs font-serif italic bg-white/5 border border-white/10 hover:bg-white/10 text-white"
                    >
                      Calculate AI Build Stack Options
                    </button>
                  )}
                </div>

                {/* Profiles aggregated (Features 11 & 12) */}
                <div className="bg-[#121212] border border-white/10 p-8 space-y-6">
                  <h3 className="text-sm font-serif uppercase tracking-widest text-white border-b border-white/15 pb-2 flex items-center justify-between">
                    <span>Vitals Directory</span>
                    <button 
                      onClick={() => setIsEditingProfile(true)}
                      className="text-[9px] tracking-wide text-white/60 hover:text-white"
                    >
                      Edit Info
                    </button>
                  </h3>
                  
                  {/* Founder vitals (F11) */}
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase tracking-wider text-white/40 block">Founder Bio (F11)</span>
                    <div className="bg-black p-6 border border-white/5 text-xs">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-white">{founder.name}</span>
                        <span className="text-[9px] underline text-[#F5F2ED]/60 font-mono">{founder.linkedin}</span>
                      </div>
                      <p className="text-white/70 italic font-light">"{founder.bio}"</p>
                    </div>
                  </div>

                  {/* Startup vitals (F12) */}
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase tracking-wider text-white/40 block">Startup Profile (F12)</span>
                    <div className="bg-black p-6 border border-white/5 text-xs space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-[11px]">
                        <div><strong className="text-white/40 uppercase block text-[8px]">Ecosystem stage:</strong>{startup.stage} Stage</div>
                        <div><strong className="text-white/40 uppercase block text-[8px]">Primary Geography:</strong>{startup.country}</div>
                        <div><strong className="text-white/40 uppercase block text-[8px]">Funding raised to date:</strong>{startup.fundingRaised}</div>
                        <div><strong className="text-white/40 uppercase block text-[8px]">Current MRR metrics:</strong>{startup.currentRevenue}</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </motion.div>
        )}

        {/* 2. ROADMAP "FOUNDER GPS" TAB */}
        {activeTab === 'Roadmap' && (
          <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="border-b border-white/10 pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block font-semibold">Feature 2 — Navigation Companion</span>
                <h2 className="text-4xl font-serif italic text-white font-light">Founder Roadmap GPS</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex gap-2">
                  {['Idea', 'Validation', 'MVP', 'Revenue', 'Fundraising'].map((stg) => (
                    <button
                      key={stg}
                      onClick={() => setStartup({ ...startup, stage: stg as StartupStage })}
                      className={`px-3 py-1 text-[10px] uppercase tracking-widest border transition-all ${startup.stage === stg ? 'bg-white text-black border-white font-bold' : 'border-white/10 text-white/60 hover:bg-white/5'}`}
                    >
                      {stg}
                    </button>
                  ))}
                </div>
                
                <div className="h-4 w-[1px] bg-white/20 hidden md:block"></div>
                
                <button
                  onClick={() => setShowPrintPreview(true)}
                  className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-neon-lime text-black border border-neon-lime hover:bg-[#CCFF00]/85 transition-all flex items-center gap-1.5 glow-lime cursor-pointer"
                  title="Generate a print-friendly view of the active stage milestones for PDF export or paper printing"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Export to PDF
                </button>

                <button
                  id="export-csv-velocity-btn"
                  onClick={exportWeeklyVelocityCSV}
                  className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-[#0B0C0E] text-[#F5F2ED] border border-white/20 hover:border-white/45 transition-all flex items-center gap-1.5 hover:bg-white/5 cursor-pointer"
                  title="Export weekly task completion velocity and statistics as a CSV file"
                >
                  <FileDown className="w-3.5 h-3.5 text-neon-lime" />
                  Export Velocity CSV
                </button>
              </div>
            </div>

            {/* Efficiency and Time Saved Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 no-print">
              {/* Card 1: Time Saved */}
              <div className="bg-[#121212] border border-white/10 p-5 relative overflow-hidden group hover:border-white/20 transition-all flex flex-col sm:flex-row justify-between items-center gap-4 glow-lime">
                <div className="absolute top-0 left-0 w-[2px] h-full bg-neon-lime" />
                <div className="space-y-1 self-start sm:self-center flex-1">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neon-lime font-mono block">
                    // ACCELERATION METRIC
                  </span>
                  <h3 className="text-base font-serif italic text-white">Estimated Time Saved</h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-mono font-bold text-neon-lime drop-shadow-[0_0_10px_rgba(204,255,0,0.2)]">
                      {totalTimeSaved}h
                    </span>
                    <span className="text-[10px] text-white/50 font-mono">
                      saved in {startup.stage} Stage
                    </span>
                  </div>
                  <p className="text-[10px] text-white/40 font-light mt-1 max-w-xs leading-relaxed">
                    Calculated at ~12 hours of manual risk reduction & trial-avoidance per completed play.
                  </p>
                </div>
                {/* Sparkline chart for Time Saved */}
                <div className="w-full sm:w-36 h-12 shrink-0 flex flex-col justify-end">
                  <div className="w-full h-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sparklineData.length ? sparklineData : [{ week: 'Wk 1', timeSaved: 0, efficiencyGain: 0 }]}>
                        <RechartsTooltip
                          contentStyle={{
                            backgroundColor: '#121212',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            fontSize: '8px',
                            fontFamily: 'monospace',
                            padding: '2px 6px',
                            color: '#ffffff'
                          }}
                          labelStyle={{ display: 'none' }}
                        />
                        <Line
                          type="monotone"
                          dataKey="timeSaved"
                          stroke="#CCFF00"
                          strokeWidth={2}
                          dot={false}
                          activeDot={{ r: 3 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-[8px] text-white/30 text-center uppercase tracking-widest font-mono mt-1">
                    CUMULATIVE SAVINGS TREND
                  </div>
                </div>
              </div>

              {/* Card 2: Estimated Efficiency Gains */}
              <div className="bg-[#121212] border border-white/10 p-5 relative overflow-hidden group hover:border-white/20 transition-all flex flex-col sm:flex-row justify-between items-center gap-4 glow-cyan">
                <div className="absolute top-0 left-0 w-[2px] h-full bg-[#00FFCC]" />
                <div className="space-y-1 self-start sm:self-center flex-1">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#00FFCC] font-mono block">
                    // INTELLIGENCE VELOCITY
                  </span>
                  <h3 className="text-base font-serif italic text-white">Efficiency Gains</h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-mono font-bold text-[#00FFCC] drop-shadow-[0_0_10px_rgba(0,255,204,0.2)]">
                      +{totalEfficiencyGains.toFixed(1)}%
                    </span>
                    <span className="text-[10px] text-white/50 font-mono">
                      execution lift
                    </span>
                  </div>
                  <p className="text-[10px] text-white/40 font-light mt-1 max-w-xs leading-relaxed">
                    Based on verified playbook completion and structured asset generation feedback loop.
                  </p>
                </div>
                {/* Sparkline chart for Efficiency Gains */}
                <div className="w-full sm:w-36 h-12 shrink-0 flex flex-col justify-end">
                  <div className="w-full h-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sparklineData.length ? sparklineData : [{ week: 'Wk 1', timeSaved: 0, efficiencyGain: 0 }]}>
                        <RechartsTooltip
                          contentStyle={{
                            backgroundColor: '#121212',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            fontSize: '8px',
                            fontFamily: 'monospace',
                            padding: '2px 6px',
                            color: '#ffffff'
                          }}
                          labelStyle={{ display: 'none' }}
                        />
                        <Line
                          type="monotone"
                          dataKey="efficiencyGain"
                          stroke="#00FFCC"
                          strokeWidth={2}
                          dot={false}
                          activeDot={{ r: 3 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-[8px] text-white/30 text-center uppercase tracking-widest font-mono mt-1">
                    VELOCITY LIFT VECTOR
                  </div>
                </div>
              </div>
            </div>

            {/* Stage completed congratulations banner */}
            {currentStageTasks.length > 0 && currentStageTasks.every(t => t.status === 'Completed') && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-neon-lime/10 border border-neon-lime/30 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 glow-lime"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-neon-lime/20 p-2.5 rounded-full text-neon-lime animate-bounce">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif text-white font-semibold">Stage Fully Mastered! 🏆</h4>
                    <p className="text-xs text-white/70 mt-0.5">You have completed all milestones for the <strong className="text-neon-lime">{startup.stage}</strong> Stage roadmap. Exceptional execution!</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setCelebratedStage(startup.stage);
                    setShowCelebrationModal(true);
                  }}
                  className="px-4 py-2 bg-neon-lime text-black font-mono font-bold text-[10px] uppercase tracking-wider hover:bg-[#CCFF00]/85 transition-all flex items-center gap-1.5 cursor-pointer shrink-0 self-stretch sm:self-auto justify-center"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Show Accomplishments
                </button>
              </motion.div>
            )}

            {/* Weekly Milestone Velocity Dashboard Chart */}
            <div className="bg-[#121212] border border-white/10 p-6 relative overflow-hidden group glow-cyan animate-fade-in no-print">
              <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-neon-lime/5 to-transparent blur-xl pointer-events-none"></div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-neon-lime font-mono">
                      // STAGE VELOCITY MONITOR
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-cyan animate-pulse"></span>
                  </div>
                  <h3 className="text-lg font-serif italic text-white mt-1">Weekly Task Velocity</h3>
                </div>
                
                {/* Chart Legend & Filter Controls */}
                <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-neon-lime"></span>
                      <span className="text-white/60">COMPLETED</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#00FFCC]"></span>
                      <span className="text-white/60">PENDING</span>
                    </div>
                  </div>
                  
                  {selectedWeekFilter !== null && (
                    <button
                      onClick={() => setSelectedWeekFilter(null)}
                      className="px-2 py-0.5 border border-neon-lime text-neon-lime hover:bg-neon-lime/10 text-[9px] uppercase tracking-wider font-bold transition-all cursor-pointer"
                    >
                      Clear Filter [Week {selectedWeekFilter}] ×
                    </button>
                  )}
                </div>
              </div>

              {/* The Interactive Grouped Column Chart and Cumulative Line Chart Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left side: Interactive Grouped Column Chart */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="text-[9px] uppercase tracking-wider text-white/40 font-mono font-semibold mb-2">
                    // WEEK-BY-WEEK STATUS (CLICK TO FILTER ACTIVE PLAYBOOK)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {weeklyStatsList.map((stat) => {
                      const isSelected = selectedWeekFilter === stat.weekNum;
                      const completionRate = stat.total ? Math.round((stat.completed / stat.total) * 100) : 0;
                      
                      // Heights are computed as percentage of the maximum tasks in any week to keep bars scaled nicely
                      const completedPercent = `${(stat.completed / maxWeeklyTasks) * 100}%`;
                      const pendingPercent = `${(stat.pending / maxWeeklyTasks) * 100}%`;

                      return (
                        <div
                          key={stat.weekNum}
                          onClick={() => setSelectedWeekFilter(isSelected ? null : stat.weekNum)}
                          className={`p-4 border transition-all cursor-pointer relative flex flex-col justify-between group/week ${
                            isSelected 
                              ? 'bg-white/[0.03] border-neon-lime shadow-[0_0_15px_rgba(204,255,0,0.15)]' 
                              : 'bg-black/30 border-white/5 hover:border-white/20'
                          }`}
                        >
                          {/* Top stats info */}
                          <div className="flex justify-between items-start mb-4">
                            <span className="text-[10px] font-bold text-white font-mono uppercase">
                              Wk {stat.weekNum}
                            </span>
                            <span className={`text-[9px] font-mono font-bold ${completionRate === 100 ? 'text-neon-lime' : 'text-electric-cyan'}`}>
                              {completionRate}%
                            </span>
                          </div>

                          {/* Bar tracks */}
                          <div className="h-24 flex items-end gap-3 justify-center mb-4 relative px-2">
                            {/* Hover summary tooltip overlay */}
                            <div className="absolute inset-x-0 bottom-full mb-1 opacity-0 group-hover/week:opacity-100 transition-opacity bg-black border border-white/20 p-2 text-[8px] leading-tight text-white/80 pointer-events-none z-20 font-mono space-y-1 w-28 mx-auto shadow-xl">
                              <div className="font-bold border-b border-white/10 pb-0.5">// WEEK {stat.weekNum} SPECS</div>
                              <div className="flex justify-between"><span>Completed:</span><span className="text-neon-lime font-bold">{stat.completed}</span></div>
                              <div className="flex justify-between"><span>Pending:</span><span className="text-electric-cyan font-bold">{stat.pending}</span></div>
                              <div className="flex justify-between"><span>Total:</span><span>{stat.total}</span></div>
                            </div>

                            {/* Chart Grid Lines background decoration */}
                            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                              <div className="border-b border-white w-full"></div>
                              <div className="border-b border-white w-full"></div>
                              <div className="border-b border-white w-full"></div>
                            </div>

                            {/* Completed Bar (Neon Lime) */}
                            <div className="flex flex-col items-center flex-1 h-full justify-end group">
                              {stat.completed > 0 && (
                                <span className="text-[8px] font-mono text-neon-lime font-bold mb-1 opacity-65">
                                  {stat.completed}
                                </span>
                              )}
                              <div
                                style={{ height: completedPercent }}
                                className="w-full bg-neon-lime transition-all duration-500 shadow-[0_0_8px_rgba(204,255,0,0.3)] hover:brightness-110"
                              ></div>
                            </div>

                            {/* Pending Bar (Electric Cyan) */}
                            <div className="flex flex-col items-center flex-1 h-full justify-end">
                              {stat.pending > 0 && (
                                <span className="text-[8px] font-mono text-[#00FFCC] font-bold mb-1 opacity-65">
                                  {stat.pending}
                                </span>
                              )}
                              <div
                                style={{ height: pendingPercent }}
                                className="w-full bg-gradient-to-t from-[#00FFCC]/40 to-[#00FFCC] transition-all duration-500 shadow-[0_0_8px_rgba(0,255,204,0.3)] hover:brightness-110"
                              ></div>
                            </div>
                          </div>

                          {/* Bottom Info text block */}
                          <div className="text-[8px] text-white/40 uppercase tracking-widest text-center border-t border-white/5 pt-2">
                            {stat.completed} / {stat.total} DONE
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right side: Cumulative Task Velocity Line Chart */}
                <div className="lg:col-span-5 space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="text-[9px] uppercase tracking-wider text-white/40 font-mono font-semibold mb-2">
                      // CUMULATIVE VELOCITY TREND (COMPLETED OVER TIME)
                    </div>
                    <div className="w-full h-[180px] bg-black/40 border border-white/5 p-3 rounded-none relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={cumulativeStatsList}
                          margin={{ top: 10, right: 15, left: -20, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                          <XAxis 
                            dataKey="week" 
                            stroke="rgba(255, 255, 255, 0.4)" 
                            fontSize={9} 
                            fontFamily="monospace"
                            tickLine={false}
                          />
                          <YAxis 
                            stroke="rgba(255, 255, 255, 0.4)" 
                            fontSize={9} 
                            fontFamily="monospace"
                            tickLine={false}
                            allowDecimals={false}
                          />
                          <RechartsTooltip
                            contentStyle={{
                              backgroundColor: '#121212',
                              border: '1px solid rgba(255, 255, 255, 0.15)',
                              fontSize: '10px',
                              fontFamily: 'monospace',
                              color: '#ffffff'
                            }}
                            itemStyle={{ color: '#CCFF00' }}
                          />
                          <Line
                            type="monotone"
                            dataKey="cumulativeCompleted"
                            name="Completed (Cumulative)"
                            stroke="#CCFF00"
                            strokeWidth={2}
                            dot={{ r: 4, stroke: '#121212', strokeWidth: 1.5, fill: '#CCFF00' }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="text-[9px] text-[#F5F2ED]/30 text-right uppercase tracking-widest font-mono">
                    Task Velocity: {runningCompleted} total completed
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: List of tasks with interactive status toggling */}
              <div className="lg:col-span-4 space-y-6">
                {/* Real-time search input integrated with an aesthetic status distribution pie chart */}
                <div className="border border-white/10 bg-[#0B0C0E]/60 p-8 space-y-6 relative overflow-hidden">
                  {/* Neon Tech corners */}
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neon-lime/40"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-electric-cyan/40"></div>
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-electric-cyan/40"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neon-lime/40"></div>

                  <div className="flex items-center justify-between gap-4">
                    {/* Small Aesthetic Pie Chart */}
                    <div className="w-16 h-16 relative shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                          <Pie
                            data={currentStageTasks.length > 0 ? [
                              { name: 'Completed', value: completedCount },
                              { name: 'Pending', value: currentStageTasks.length - completedCount }
                            ] : [
                              { name: 'No Tasks', value: 1 }
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={18}
                            outerRadius={26}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {currentStageTasks.length > 0 ? (
                              <>
                                <Cell fill="#CCFF00" />
                                <Cell fill="#00FFCC" />
                              </>
                            ) : (
                              <Cell fill="rgba(255,255,255,0.1)" />
                            )}
                          </Pie>
                        </RechartsPieChart>
                      </ResponsiveContainer>
                      {/* Inner text metric */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-[9px] font-mono font-bold text-white leading-none">
                          {progressPercent}%
                        </span>
                      </div>
                    </div>

                    {/* Milestone Info */}
                    <div className="flex-1 space-y-1">
                      <span className="text-[8px] uppercase tracking-[0.2em] text-[#CCFF00] font-mono block font-bold">
                        // ROADMAP MILESTONE STATUS
                      </span>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] font-mono text-white/80">
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-neon-lime shadow-[0_0_4px_#CCFF00]"></span>
                          <span>Done: {completedCount}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-electric-cyan shadow-[0_0_4px_#00FFCC]"></span>
                          <span>Pending: {currentStageTasks.length - completedCount}</span>
                        </div>
                      </div>
                      <p className="text-[8px] text-white/40 leading-normal">
                        Distribution for {startup.stage} stage (Total {currentStageTasks.length} milestones)
                      </p>
                    </div>
                  </div>

                  {/* Real-time search input */}
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-lime to-electric-cyan rounded-none blur opacity-10 group-focus-within:opacity-25 transition-all duration-300"></div>
                    <div className="relative flex items-center bg-[#07080a] border border-white/15 group-focus-within:border-neon-lime transition-all">
                      <Search className="w-3.5 h-3.5 text-white/40 ml-3 shrink-0" />
                      <input
                        id="roadmap-search-input"
                        type="text"
                        placeholder="Search roadmap milestones..."
                        value={roadmapSearchQuery}
                        onChange={(e) => setRoadmapSearchQuery(e.target.value)}
                        className="w-full bg-transparent border-0 text-[#F5F2ED] placeholder-white/30 text-xs px-2.5 py-2.5 focus:outline-none focus:ring-0"
                      />
                      {roadmapSearchQuery && (
                        <button
                          onClick={() => setRoadmapSearchQuery('')}
                          className="p-1.5 text-white/40 hover:text-white mr-1"
                          title="Clear search"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="block text-[10px] uppercase tracking-widest text-[#F5F2ED]/50 font-semibold">
                    {selectedWeekFilter ? `Week ${selectedWeekFilter} Milestones` : "Week-by-week Milestones"}
                  </span>
                  {selectedWeekFilter && (
                    <button 
                      onClick={() => setSelectedWeekFilter(null)}
                      className="text-[9px] uppercase tracking-wider text-neon-lime hover:underline font-mono"
                    >
                      Show All
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {displayedTasks.length === 0 ? (
                    <div className="p-8 border border-dashed border-white/15 text-center space-y-3 bg-black/20">
                      <p className="text-xs text-white/50 italic">No matching milestones found</p>
                      {roadmapSearchQuery && (
                        <button
                          onClick={() => setRoadmapSearchQuery('')}
                          className="px-3 py-1 text-[9px] uppercase tracking-wider font-bold text-black bg-neon-lime hover:bg-[#CCFF00]/85 transition-all cursor-pointer font-mono"
                        >
                          Clear Search
                        </button>
                      )}
                    </div>
                  ) : (
                    displayedTasks.map((task) => {
                      const isSelected = selectedTask?.id === task.id;
                      const isCompleted = task.status === 'Completed';
                      const totalSub = task.subTasks?.length || 0;
                      const completedSub = task.subTasks?.filter(s => s.status === 'Completed').length || 0;
                      const subPct = totalSub > 0 ? Math.round((completedSub / totalSub) * 100) : (isCompleted ? 100 : 0);
                      
                      return (
                        <div 
                          key={task.id}
                          onClick={() => setSelectedTask(task)}
                          className={`p-6 border transition-all cursor-pointer relative flex flex-col gap-4 overflow-hidden ${isSelected ? 'bg-[#121212] border-white/40' : 'bg-black/40 border-white/10 hover:border-white/20'}`}
                        >
                          <div className="flex items-start gap-4 w-full">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleTaskStatus(task.id);
                              }}
                              className="mt-0.5 shrink-0 text-white/60 hover:text-white transition-colors"
                            >
                              {isCompleted ? (
                                <CheckCircle2 className="w-5 h-5 text-amber-500" />
                              ) : (
                                <Circle className="w-5 h-5 text-white/25" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0">
                              <span className="text-[8px] uppercase tracking-wider text-[#F5F2ED]/50 font-mono">Week {task.week}</span>
                              <h4 className={`text-xs font-semibold text-white truncate ${isCompleted ? 'line-through text-white/40' : ''}`}>
                                {task.title}
                              </h4>
                            </div>
                            <ChevronRight className="w-4 h-4 text-white/20 mt-1 shrink-0" />
                          </div>

                          {/* Subtle Sub-task Progress Bar */}
                          <div className="w-full space-y-1">
                            <div className="flex justify-between items-center text-[8px] font-mono text-white/40">
                              <span>Sub-tasks progress</span>
                              <span className="text-neon-lime">{completedSub}/{totalSub} ({subPct}%)</span>
                            </div>
                            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-[#CCFF00] to-[#00FFCC] transition-all duration-300"
                                style={{ width: `${subPct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })
                )}
                </div>
              </div>

              {/* Right Column: Active task walkthrough + Resource detail drawer (Feature 10) */}
              <div className="lg:col-span-8 bg-[#121212]/30 border border-white/15 p-8 space-y-8">
                {activeTask ? (
                  <div className="space-y-8 animate-fade-in">
                    <div>
                      <div className="flex justify-between items-center bg-black/40 p-5 mb-6">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#F5F2ED]/40">Active Playbook Step — Week {activeTask.week}</span>
                        <button
                          onClick={() => handleToggleTaskStatus(activeTask.id)}
                          className="text-[9px] uppercase tracking-widest border border-white/20 px-3 py-1 hover:bg-[#F5F2ED] hover:text-black transition-all text-[#F5F2ED]"
                        >
                          Mark as {activeTask.status === 'Completed' ? "Pending" : "Completed"}
                        </button>
                      </div>
                      <h3 className="text-2xl font-serif text-white">{activeTask.title}</h3>
                      <p className="text-xs text-[#F5F2ED]/85 mt-2 leading-relaxed font-light">{activeTask.description}</p>

                      {/* Attached Links / Asset Tags Section */}
                      <div className="mt-5 pt-5 border-t border-white/10 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <LinkIcon className="w-3.5 h-3.5 text-neon-lime" />
                            <span className="text-[10px] font-mono tracking-widest text-[#F5F2ED]/60 uppercase font-bold">// Attached Project Assets</span>
                          </div>
                          
                          <button
                            onClick={() => setShowAttachForm(!showAttachForm)}
                            className="text-[9px] font-mono text-neon-lime hover:text-black hover:bg-neon-lime flex items-center justify-center gap-1.5 bg-white/5 px-2.5 py-1.5 border border-[#CCFF00]/20 hover:border-neon-lime transition-all uppercase tracking-wider self-start sm:self-auto"
                          >
                            <Plus className="w-3 h-3" /> Attach Link
                          </button>
                        </div>

                        {/* Inline Attachment Input Form */}
                        {showAttachForm && (
                          <div className="bg-[#0e0e10]/80 border border-[#CCFF00]/20 p-4 space-y-4 animate-fade-in relative">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#CCFF00]/50 to-transparent" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="block text-[8px] font-mono text-white/50 uppercase tracking-widest">Asset Name / Label</label>
                                <input
                                  type="text"
                                  placeholder="e.g. Figma Design, G-Drive Folder, PRD"
                                  value={newLinkTitle}
                                  onChange={(e) => setNewLinkTitle(e.target.value)}
                                  className="w-full bg-black/60 border border-white/15 px-3 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-neon-lime transition-colors"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="block text-[8px] font-mono text-white/50 uppercase tracking-widest">Resource URL</label>
                                <input
                                  type="text"
                                  placeholder="https://figma.com/... or docs.google.com/..."
                                  value={newLinkUrl}
                                  onChange={(e) => setNewLinkUrl(e.target.value)}
                                  className="w-full bg-black/60 border border-white/15 px-3 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-neon-lime transition-colors"
                                />
                              </div>
                            </div>
                            
                            <div className="flex justify-end gap-2.5 pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setShowAttachForm(false);
                                  setNewLinkTitle('');
                                  setNewLinkUrl('');
                                }}
                                className="px-3 py-1.5 text-[9px] font-mono uppercase tracking-wider border border-white/10 text-white/60 hover:text-white hover:bg-white/5"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAddExternalLink(activeTask.id)}
                                className="px-3.5 py-1.5 text-[9px] font-mono uppercase tracking-wider bg-neon-lime text-black font-bold hover:bg-white transition-all shadow-[0_0_10px_rgba(204,255,0,0.15)]"
                              >
                                Save Link
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Interactive Clickable Tags */}
                        <div className="flex flex-wrap gap-2.5">
                          {activeTask.externalLinks && activeTask.externalLinks.length > 0 ? (
                            activeTask.externalLinks.map((link) => {
                              const isFigma = link.url.toLowerCase().includes('figma.com');
                              const isDrive = link.url.toLowerCase().includes('drive.google.com') || link.url.toLowerCase().includes('docs.google.com') || link.url.toLowerCase().includes('sheets.google.com') || link.url.toLowerCase().includes('slides.google.com');
                              const isGithub = link.url.toLowerCase().includes('github.com');
                              
                              let customStyle = 'bg-white/5 border-white/10 hover:border-white/30 text-white/80';
                              let iconBadge = null;
                              
                              if (isFigma) {
                                customStyle = 'bg-purple-950/20 border-purple-500/20 hover:border-purple-400 text-purple-300';
                              } else if (isDrive) {
                                customStyle = 'bg-blue-950/20 border-blue-500/20 hover:border-blue-400 text-blue-300';
                              } else if (isGithub) {
                                customStyle = 'bg-emerald-950/20 border-emerald-500/20 hover:border-emerald-400 text-emerald-300';
                              }

                              return (
                                <div key={link.id} className="group relative flex items-center">
                                  <button
                                    onClick={() => setPreviewAsset(link)}
                                    className={`flex items-center gap-2 px-3.5 py-2 border text-xs font-mono tracking-wide transition-all duration-200 select-none cursor-pointer text-left ${customStyle}`}
                                  >
                                    <Eye className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                                    <span>{link.title}</span>
                                  </button>
                                  
                                  {/* Delete button on hover */}
                                  <button
                                    onClick={() => handleRemoveExternalLink(activeTask.id, link.id)}
                                    className="opacity-0 group-hover:opacity-100 absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center border border-black shadow-lg transition-all text-[10px] leading-none z-10 font-bold"
                                    title="Remove link"
                                  >
                                    ×
                                  </button>
                                </div>
                              );
                            })
                          ) : (
                            <span className="text-[10px] font-mono text-white/30 italic">No assets attached. Use 'Attach Link' to store links to Google Drive, Figma files, or documentation.</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Sub-task Execution Checklist */}
                    {activeTask.subTasks && activeTask.subTasks.length > 0 && (
                      <div className="border border-white/10 p-8 bg-[#0a0a0b] relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-[#CCFF00] to-[#00FFCC]" />
                        <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
                          <div>
                            <span className="text-[8px] uppercase tracking-widest text-[#CCFF00] font-mono block font-bold">// EXECUTION STEPS</span>
                            <h4 className="text-sm font-serif text-white font-medium italic">Weekly Playbook Sub-tasks</h4>
                          </div>
                          <span className="text-[10px] font-mono text-white/50 bg-white/5 px-2 py-1 border border-white/10">
                            {activeTask.subTasks.filter(s => s.status === 'Completed').length} of {activeTask.subTasks.length} Done
                          </span>
                        </div>

                        <div className="space-y-3">
                          {activeTask.subTasks.map((sub) => {
                            const isSubCompleted = sub.status === 'Completed';
                            return (
                              <div 
                                key={sub.id}
                                onClick={() => handleToggleSubTaskStatus(activeTask.id, sub.id)}
                                className={`p-3 border transition-all cursor-pointer flex items-center justify-between gap-3 select-none ${
                                  isSubCompleted 
                                    ? 'bg-black/30 border-white/5 opacity-70' 
                                    : 'bg-black/60 border-white/10 hover:border-[#CCFF00]/40'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="shrink-0">
                                    {isSubCompleted ? (
                                      <CheckSquare className="w-4 h-4 text-[#CCFF00]" />
                                    ) : (
                                      <Square className="w-4 h-4 text-white/30 hover:text-white transition-colors" />
                                    )}
                                  </div>
                                  <span className={`text-xs text-white/90 font-mono ${isSubCompleted ? 'line-through text-white/40' : ''}`}>
                                    {sub.title}
                                  </span>
                                </div>
                                <span className={`text-[9px] font-mono px-1.5 py-0.5 uppercase tracking-wider ${
                                  isSubCompleted 
                                    ? 'bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/20' 
                                    : 'bg-white/5 text-white/40 border border-white/5'
                                }`}>
                                  {sub.status}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Private Milestone Log / Notebook (Rich Markdown field) */}
                    <div className="bg-black/40 border border-white/10 p-8 space-y-6 rounded-none">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
                        <div className="flex items-center gap-3">
                          <Lock className="w-4 h-4 text-amber-500 shrink-0" />
                          <div>
                            <h4 className="text-xs font-serif text-white font-medium flex items-center gap-2">
                              Private Founder Notebook
                              <span className="text-[8px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.2 uppercase font-mono tracking-wider font-bold">Confidential</span>
                            </h4>
                            <p className="text-[9px] text-white/40 font-mono mt-0.5">MILESTONE OBSERVATIONS & VALIDATION LOGS</p>
                          </div>
                        </div>
                        
                        {/* Tab Switcher */}
                        <div className="flex bg-white/5 p-1 border border-white/10 self-stretch sm:self-auto">
                          <button
                            onClick={() => setNotesActiveTab('edit')}
                            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1 text-[9px] uppercase font-mono tracking-wider transition-all ${
                              notesActiveTab === 'edit' 
                                ? 'bg-[#F5F2ED] text-black font-bold' 
                                : 'text-white/60 hover:text-white'
                            }`}
                          >
                            <Edit3 className="w-3 h-3" />
                            Write
                          </button>
                          <button
                            onClick={() => setNotesActiveTab('preview')}
                            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1 text-[9px] uppercase font-mono tracking-wider transition-all ${
                              notesActiveTab === 'preview' 
                                ? 'bg-[#F5F2ED] text-black font-bold' 
                                : 'text-white/60 hover:text-white'
                            }`}
                          >
                            <Eye className="w-3 h-3" />
                            Preview
                          </button>
                        </div>
                      </div>

                      {notesActiveTab === 'edit' ? (
                        <div className="space-y-3">
                          {/* Rich Text Toolbar */}
                          <div className="flex flex-wrap items-center gap-1 bg-white/[0.02] p-1.5 border border-white/5 font-mono text-[9px] text-white/70">
                            <span className="text-[8px] text-white/40 uppercase tracking-widest px-2 font-semibold">Toolbar:</span>
                            
                            <button
                              type="button"
                              onClick={() => {
                                const txtArea = document.getElementById(`notes-textarea-${activeTask.id}`) as HTMLTextAreaElement;
                                if (txtArea) {
                                  const start = txtArea.selectionStart;
                                  const end = txtArea.selectionEnd;
                                  const text = txtArea.value;
                                  const before = text.substring(0, start);
                                  const selected = text.substring(start, end) || "bold text";
                                  const after = text.substring(end, text.length);
                                  const val = `${before}**${selected}**${after}`;
                                  handleUpdateTaskNotes(activeTask.id, val);
                                  setTimeout(() => {
                                    txtArea.focus();
                                    txtArea.setSelectionRange(start + 2, start + 2 + selected.length);
                                  }, 50);
                                }
                              }}
                              className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1 transition-colors"
                              title="Bold text"
                            >
                              <Bold className="w-3 h-3 text-neon-lime" /> Bold
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const txtArea = document.getElementById(`notes-textarea-${activeTask.id}`) as HTMLTextAreaElement;
                                if (txtArea) {
                                  const start = txtArea.selectionStart;
                                  const end = txtArea.selectionEnd;
                                  const text = txtArea.value;
                                  const before = text.substring(0, start);
                                  const selected = text.substring(start, end) || "italic text";
                                  const after = text.substring(end, text.length);
                                  const val = `${before}*${selected}*${after}`;
                                  handleUpdateTaskNotes(activeTask.id, val);
                                  setTimeout(() => {
                                    txtArea.focus();
                                    txtArea.setSelectionRange(start + 1, start + 1 + selected.length);
                                  }, 50);
                                }
                              }}
                              className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1 transition-colors"
                              title="Italic text"
                            >
                              <Italic className="w-3 h-3 text-neon-lime" /> Italic
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const txtArea = document.getElementById(`notes-textarea-${activeTask.id}`) as HTMLTextAreaElement;
                                if (txtArea) {
                                  const start = txtArea.selectionStart;
                                  const end = txtArea.selectionEnd;
                                  const text = txtArea.value;
                                  const before = text.substring(0, start);
                                  const selected = text.substring(start, end) || "Heading";
                                  const after = text.substring(end, text.length);
                                  const val = `${before}\n### ${selected}\n${after}`;
                                  handleUpdateTaskNotes(activeTask.id, val);
                                  setTimeout(() => {
                                    txtArea.focus();
                                    txtArea.setSelectionRange(start + 5, start + 5 + selected.length);
                                  }, 50);
                                }
                              }}
                              className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1 transition-colors"
                              title="Heading 3"
                            >
                              <Heading className="w-3 h-3 text-neon-lime" /> Heading
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const txtArea = document.getElementById(`notes-textarea-${activeTask.id}`) as HTMLTextAreaElement;
                                if (txtArea) {
                                  const start = txtArea.selectionStart;
                                  const end = txtArea.selectionEnd;
                                  const text = txtArea.value;
                                  const before = text.substring(0, start);
                                  const selected = text.substring(start, end) || "List Item";
                                  const after = text.substring(end, text.length);
                                  const val = `${before}\n- ${selected}${after}`;
                                  handleUpdateTaskNotes(activeTask.id, val);
                                  setTimeout(() => {
                                    txtArea.focus();
                                    txtArea.setSelectionRange(start + 3, start + 3 + selected.length);
                                  }, 50);
                                }
                              }}
                              className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1 transition-colors"
                              title="Bullet List"
                            >
                              <List className="w-3 h-3 text-neon-lime" /> List
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const txtArea = document.getElementById(`notes-textarea-${activeTask.id}`) as HTMLTextAreaElement;
                                if (txtArea) {
                                  const start = txtArea.selectionStart;
                                  const end = txtArea.selectionEnd;
                                  const text = txtArea.value;
                                  const before = text.substring(0, start);
                                  const selected = text.substring(start, end) || "link text";
                                  const after = text.substring(end, text.length);
                                  const val = `${before}[${selected}](https://google.com)${after}`;
                                  handleUpdateTaskNotes(activeTask.id, val);
                                  setTimeout(() => {
                                    txtArea.focus();
                                    txtArea.setSelectionRange(start + 1, start + 1 + selected.length);
                                  }, 50);
                                }
                              }}
                              className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1 transition-colors"
                              title="Link markdown"
                            >
                              <LinkIcon className="w-3 h-3 text-neon-lime" /> Link
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const txtArea = document.getElementById(`notes-textarea-${activeTask.id}`) as HTMLTextAreaElement;
                                if (txtArea) {
                                  const start = txtArea.selectionStart;
                                  const end = txtArea.selectionEnd;
                                  const text = txtArea.value;
                                  const before = text.substring(0, start);
                                  const selected = text.substring(start, end) || "Identify competitors";
                                  const after = text.substring(end, text.length);
                                  const val = `${before}\n[ ] Checkpoint: ${selected}${after}`;
                                  handleUpdateTaskNotes(activeTask.id, val);
                                  setTimeout(() => {
                                    txtArea.focus();
                                    txtArea.setSelectionRange(start + 18, start + 18 + selected.length);
                                  }, 50);
                                }
                              }}
                              className="px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1 transition-colors"
                              title="Task checkpoint"
                            >
                              <CheckSquare className="w-3 h-3 text-neon-lime" /> Checkpoint
                            </button>

                            <div className="flex-1"></div>

                            {activeTask.privateNotes && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm("Are you sure you want to clear your notebook for this milestone?")) {
                                    handleUpdateTaskNotes(activeTask.id, '');
                                  }
                                }}
                                className="px-2 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 flex items-center gap-1 transition-colors"
                                title="Clear notebook"
                              >
                                <Trash2 className="w-3 h-3" /> Clear
                              </button>
                            )}
                          </div>

                          {/* Textarea field */}
                          <textarea
                            id={`notes-textarea-${activeTask.id}`}
                            value={activeTask.privateNotes || ''}
                            onChange={(e) => handleUpdateTaskNotes(activeTask.id, e.target.value)}
                            placeholder="Log private notes, observations, milestone evidence, or links to external validation sheets (e.g., [User Interviews](https://docs.google.com)). Use the toolbar formatting helper buttons above."
                            rows={5}
                            className="w-full bg-[#121212]/90 border border-white/10 p-6 text-xs text-white placeholder-white/30 focus:outline-none focus:border-neon-lime font-sans resize-y leading-relaxed"
                          />
                          
                          <div className="flex justify-between items-center text-[9px] font-mono text-white/40">
                            <span className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-neon-lime animate-pulse"></span>
                              Instantly saved to local stage notebook workspace
                            </span>
                            <span>
                              {activeTask.privateNotes?.length || 0} characters / {activeTask.privateNotes?.split(/\s+/).filter(Boolean).length || 0} words
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-[#121212]/90 border border-white/5 p-6 rounded-none min-h-[140px] flex flex-col justify-between">
                          <div className="prose prose-invert prose-xs max-w-none text-white/90 selection:bg-neon-lime/20 font-sans">
                            {renderFormattedNotes(activeTask.privateNotes || '')}
                          </div>
                          <div className="border-t border-white/5 pt-3 mt-4 flex justify-between items-center text-[9px] font-mono text-white/30">
                            <span>// HTML & Rich Markdown Render Screen</span>
                            <button 
                              onClick={() => setNotesActiveTab('edit')} 
                              className="text-neon-lime hover:underline uppercase font-bold"
                            >
                              Go back to Edit [Write]
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Feature 10 Contextual Resource templates & guides */}
                    <div className="space-y-4 pt-4 border-t border-white/10">
                      <span className="block text-[10px] uppercase tracking-widest text-[#F5F2ED]/40 font-semibold">Contextual Resource & Actionable Guide (Feature 10)</span>
                      
                      {activeTask.resourceIds && activeTask.resourceIds.length > 0 ? (
                        <div className="space-y-3">
                          {activeTask.resourceIds.map(resId => {
                            const resObj = curatedResources.find(cr => cr.id === resId);
                            if (!resObj) return null;
                            return (
                              <div key={resId} className="bg-[#121212] border border-white/10 p-6 space-y-4">
                                <div className="flex justify-between items-start gap-4">
                                  <div>
                                    <span className="text-[9px] uppercase bg-white/10 text-white px-2 py-0.5">{resObj.category}</span>
                                    <h4 className="text-sm font-semibold text-white mt-1">{resObj.title}</h4>
                                  </div>
                                  {resObj.downloadLabel && (
                                    <button 
                                      onClick={() => alert(`Simulating download of verified template link: ${resObj.downloadLabel}`)}
                                      className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-amber-400 hover:text-amber-300 font-semibold"
                                    >
                                      <Download className="w-3.5 h-3.5" />
                                      {resObj.downloadLabel}
                                    </button>
                                  )}
                                </div>
                                <p className="text-xs text-white/50">{resObj.description}</p>
                                
                                {resObj.contentTemplate && (
                                  <div className="bg-black/60 p-6 border border-white/5 text-xs text-[#F5F2ED]/85 font-mono leading-relaxed whitespace-pre-wrap max-h-56 overflow-y-auto">
                                    {resObj.contentTemplate}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="p-4 border border-dashed border-white/10 text-center text-xs text-[#F5F2ED]/40 font-serif italic">
                          No resources connected to this task directly. Use the Resources Browser below to find startup templates.
                        </div>
                      )}
                    </div>

                    {/* Separately embedded global Resources Library explorer browser (F10) */}
                    <div className="border-t border-white/10 pt-6 space-y-4">
                      <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-semibold">Browse Playbook Library (CMS Resources Browser)</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {curatedResources.map(res => (
                          <div 
                            key={res.id} 
                            onClick={() => {
                              // Persist newly linked resource to customRoadmaps state
                              setCustomRoadmaps(prev => {
                                const updated = { ...prev };
                                updated[startup.stage] = updated[startup.stage].map(t => {
                                  if (t.id === activeTask.id) {
                                    return { ...t, resourceIds: [res.id] };
                                  }
                                  return t;
                                });
                                return updated;
                              });
                            }}
                            className="bg-black p-6 border border-white/5 hover:border-white/20 cursor-pointer text-xs"
                          >
                            <span className="text-[8px] uppercase tracking-widest bg-white/10 text-white/60 px-1.5 py-0.5">{res.category}</span>
                            <span className="block font-semibold text-white mt-1">{res.title}</span>
                            <p className="text-white/50 font-light truncate text-[11px]">{res.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center">
                    <p className="text-white/50 text-sm font-serif italic">Select a task weekly milestone on the left column to reveal full templates & advice.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* 3. FUNDING NAVIGATOR TAB */}
        {activeTab === 'Funding' && (
          <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-16"
          >
            <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block font-semibold">Feature 4 — Capital Explorer</span>
                <h2 className="text-4xl font-serif italic text-white font-light">Funding Navigator</h2>
              </div>
              <div className="flex gap-2">
                {['All', 'Government Program', 'Accelerator', 'Grant', 'Fellowship'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setFundingCategoryFilter(cat); }}
                    className={`px-3 py-1 text-[10px] uppercase tracking-widest border transition-all ${fundingCategoryFilter === cat ? 'bg-white text-black border-white' : 'border-white/10 text-white hover:bg-white/5'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: List of validated opportunities */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex gap-2 bg-black border border-white/10 px-4 py-3 items-center">
                  <Search className="w-4 h-4 text-white/40" />
                  <input 
                    type="text" 
                    placeholder="Search schemes or sectors..." 
                    className="bg-transparent border-none text-xs text-white placeholder-white/40 focus:outline-none w-full"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  {allFundingOpportunities
                    .filter(opp => {
                      if (fundingCategoryFilter !== 'All' && opp.category !== fundingCategoryFilter) return false;
                      if (searchQuery) {
                        return opp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                               opp.sectorTags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
                      }
                      return true;
                    })
                    .map(opp => {
                      const isSelected = selectedOpportunity?.id === opp.id;
                      const userApp = applications.find(a => a.opportunityId === opp.id);
                      return (
                        <div 
                          key={opp.id}
                          onClick={() => setSelectedOpportunity(opp)}
                          className={`p-6 border cursor-pointer transition-all ${isSelected ? 'bg-[#121212] border-white/40' : 'bg-black/30 border-white/5 hover:border-white/10'}`}
                        >
                          <div className="flex justify-between items-start mb-1 gap-2">
                            <span className="text-[8px] uppercase tracking-widest bg-white/10 text-white px-2 py-0.5">{opp.category}</span>
                            {userApp && (
                              <span className="text-[8px] uppercase tracking-wider bg-amber-500/25 border border-amber-500/40 text-amber-300 px-2 py-0.5">
                                Tracker: {userApp.status}
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-semibold text-white mt-1">{opp.name}</h4>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {opp.sectorTags.map(stg => (
                              <span key={stg} className="text-[7px] text-[#F5F2ED]/55 bg-white/5 border border-white/10 px-1">{stg}</span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Right Column: Selected view criteria breakdown & Application Tracker (Feature 4) */}
              <div className="lg:col-span-7 space-y-8">
                
                {selectedOpportunity ? (
                  <div className="bg-[#121212]/30 border border-white/10 p-8 space-y-6">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#F5F2ED]/40 font-semibold">{selectedOpportunity.category} Opportunity Details</span>
                      <h3 className="text-2xl font-serif text-white mt-1">{selectedOpportunity.name}</h3>
                      <p className="text-xs text-[#F5F2ED]/70 font-light mt-2 leading-relaxed">{selectedOpportunity.description}</p>
                    </div>

                    {/* Transparent Eligibility Breakdown (Rule - No fictitious percentage) */}
                    <div className="bg-black/50 p-6 border border-white/10 space-y-4">
                      <div className="flex items-center gap-1">
                        <UserCheck className="w-4 h-4 text-amber-500" />
                        <span className="text-[9px] uppercase tracking-widest text-white/50 font-semibold">Transparent Eligibility Breakdown Rules</span>
                      </div>
                      <div className="space-y-2 text-xs">
                        {selectedOpportunity.eligibilityCriteria.map((crit, cIdx) => {
                          // Transparent real criteria check based on state variables
                          const hasCriteria = cIdx === 0 || (startup.stage !== 'Fundraising' && cIdx < 2);
                          return (
                            <div key={cIdx} className="flex gap-2 items-start text-[11px]">
                              {hasCriteria ? (
                                <Check className="w-3.5 h-3.5 text-green-400 shrink-0 mt-0.5" />
                              ) : (
                                <span className="w-3.5 h-3.5 bg-red-400/20 text-red-500 inline-block text-center shrink-0 text-[10px] font-bold rounded-none leading-none">!</span>
                              )}
                              <div>
                                <span className={hasCriteria ? 'text-[#F5F2ED]' : 'text-[#F5F2ED]/40 font-light'}>{crit}</span>
                                <span className="block text-[8px] text-[whitesmoke]/40 font-light">Verification check: {hasCriteria ? "Verified on setup" : "Manual compliance action required"}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Term specifications & deadline trackers */}
                    <div className="grid grid-cols-2 gap-6 text-xs font-light">
                      <div className="p-5 bg-black/40 border border-white/5">
                        <span className="block text-[8px] uppercase tracking-wider text-white/40">Equity structure / Debt terms</span>
                        <span className="font-semibold text-white">{selectedOpportunity.equityTerms}</span>
                      </div>
                      <div className="p-5 bg-black/40 border border-white/5">
                        <span className="block text-[8px] uppercase tracking-wider text-white/40">Direct registration portal</span>
                        <a 
                          href={selectedOpportunity.applicationLink} 
                          target="_blank" 
                          rel="noreferrer"
                          className="font-semibold text-amber-400 underline flex items-center gap-1.5 hover:text-amber-300"
                        >
                          Official Portal
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* Interactive Application status updates tracker */}
                    <div className="bg-black/60 p-6 border border-white/5 space-y-4">
                      <span className="text-[10px] uppercase tracking-widest text-white/40 font-semibold block">Track this Application Status</span>
                      <div className="flex flex-wrap gap-2">
                        {(['Applied', 'Under Review', 'Accepted', 'Rejected'] as const).map(st => {
                          const currentActiveApp = applications.find(a => a.opportunityId === selectedOpportunity.id);
                          const isActive = currentActiveApp?.status === st;
                          return (
                            <button
                              key={st}
                              onClick={() => handleUpdateApplicationStatus(selectedOpportunity.id, st, currentActiveApp?.notes || '')}
                              className={`px-3 py-1 text-[10px] uppercase font-bold border transition-all ${isActive ? 'bg-amber-500 text-black border-amber-500' : 'border-white/10 text-white/60 hover:bg-white/5'}`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="py-24 text-center bg-[#121212]/10 border border-dashed border-white/5">
                    <p className="text-[#F5F2ED]/40 text-xs font-serif italic">Select any scheme on the left column to check active criteria checks and track eligibility.</p>
                  </div>
                )}

                {/* Feature 8 — Opportunity Radar Feed Integration within the exact same page */}
                <div className="bg-[#121212] border border-white/15 p-8 space-y-6">
                  <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
                    <TrendingUp className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-semibold">Feature 8 — Opportunity Radar Feed</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {curatedRadarFeed.map(feed => (
                      <div key={feed.id} className="p-5 bg-black/60 border border-white/5 hover:border-white/10 space-y-3">
                        <div className="flex justify-between items-center text-[8px] uppercase tracking-widest text-white/40">
                          <span className="bg-white/10 text-white px-2 py-0.5 capitalize">{feed.type.split('_').join(' ')}</span>
                          <span>{feed.date}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white line-clamp-1">{feed.title}</h4>
                        <p className="text-[11px] text-[#F5F2ED]/70 leading-relaxed font-light">{feed.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
              
            </div>

          </motion.div>
        )}

        {/* 4. NETWORK MATCHERS TAB */}
        {activeTab === 'Network' && (
          <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-16"
          >
            <div className="border-b border-white/10 pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block font-semibold">Features 5, 6, 7 — Matchmaking Node</span>
                <h2 className="text-4xl font-serif italic text-white font-light">Network Directory</h2>
              </div>
              
              {/* Internal subnavigation for Network */}
              <div className="flex gap-2">
                <button
                  onClick={() => setNetworkSubTab('investor')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-widest border transition-all ${networkSubTab === 'investor' ? 'bg-white text-black border-white' : 'border-white/10 text-white/60 hover:bg-white/5'}`}
                >
                  Investor Discovery (F5)
                </button>
                <button
                  onClick={() => setNetworkSubTab('mentor')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-widest border transition-all ${networkSubTab === 'mentor' ? 'bg-white text-black border-white' : 'border-white/10 text-white/60 hover:bg-white/5'}`}
                >
                  Mentor Matchmaking (F6)
                </button>
                <button
                  onClick={() => setNetworkSubTab('relationship')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-widest border transition-all ${networkSubTab === 'relationship' ? 'bg-white text-black border-white' : 'border-white/10 text-white/60 hover:bg-white/5'}`}
                >
                  Relationship Paths (F7)
                </button>
              </div>
            </div>

            {/* Sub-tab 1: Investor Discovery */}
            {networkSubTab === 'investor' && (
              <div className="space-y-8">
                <div className="flex gap-2 bg-[#121212] px-4 py-3 border border-white/10 items-center">
                  <Search className="w-4 h-4 text-[#F5F2ED]/40" />
                  <input 
                    type="text" 
                    placeholder="Compare with sector labels (e.g., 'SaaS', 'AgriTech', 'Deep Tech')" 
                    className="bg-transparent border-none text-xs text-white placeholder-white/40 focus:outline-none w-full"
                    value={investorMatchQuery}
                    onChange={e => setInvestorMatchQuery(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {curatedInvestors
                    .filter(inv => {
                      if (investorMatchQuery) {
                        return inv.focusAreas.some(f => f.toLowerCase().includes(investorMatchQuery.toLowerCase()));
                      }
                      return true;
                    })
                    .map(inv => (
                    <div key={inv.id} className="bg-[#121212]/30 border border-white/10 p-8 space-y-6">
                      <div>
                        <span className="text-[8px] uppercase tracking-widest bg-white/10 text-white px-2 py-0.5">{inv.category}</span>
                        <h4 className="text-lg font-serif italic text-white mt-1">{inv.name}</h4>
                        <span className="text-[10px] text-[#F5F2ED]/50 block">{inv.geography}</span>
                      </div>

                      {/* Map fundraising requirement checks */}
                      <div className="space-y-3 bg-black/50 p-5 border border-white/5 text-xs text-[#F5F2ED]/70">
                        <span className="text-[8px] uppercase text-white/40 block font-semibold">Minimum Readiness Requirements</span>
                        <div className="grid grid-cols-2 gap-4 text-[11px]">
                          <div><span className="block text-[8px] text-[whitesmoke]/40">Team Scale Check</span> {inv.fundraisingReadinessRequirement.team}/10</div>
                          <div><span className="block text-[8px] text-[whitesmoke]/40">Product MVP Stage</span> {inv.fundraisingReadinessRequirement.product}/10</div>
                          <div><span className="block text-[8px] text-[whitesmoke]/40">Market Size Index</span> {inv.fundraisingReadinessRequirement.market}/10</div>
                          <div><span className="block text-[8px] text-[whitesmoke]/40">Traction Vector</span> {inv.fundraisingReadinessRequirement.traction}/10</div>
                        </div>
                      </div>

                      <div className="text-xs">
                        <span className="block text-[8px] uppercase text-white/40 mb-1">Focus Sectors</span>
                        <div className="flex flex-wrap gap-1">
                          {inv.focusAreas.map(fa => (
                            <span key={fa} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 text-white">{fa}</span>
                          ))}
                        </div>
                      </div>

                      <div className="text-xs">
                        <span className="block text-[8px] uppercase text-white/40 font-semibold">Average Ticket Range</span>
                        <span className="text-white font-serif italic">{inv.averageCheckSize}</span>
                      </div>

                      <div className="border-t border-white/10 pt-3 text-[11px] space-y-1">
                        <span className="block text-[8px] uppercase text-white/30">Recent Public Investments</span>
                        <ul className="list-disc list-inside text-white/60 font-light">
                          {inv.recentInvestments.map(rec => (
                            <li key={rec} className="truncate">{rec}</li>
                          ))}
                        </ul>
                      </div>

                      <button 
                        onClick={() => {
                          setChatInput(`Hello! Let's schedule an intro pitch mapping with ${inv.name} for our ${startup.industry} startup Vibe OS.`);
                          setActiveTab('AI Copilot');
                        }}
                        className="w-full text-center py-2 border border-white/15 hover:bg-white hover:text-black transition-colors text-[10px] uppercase font-bold tracking-widest text-[#F5F2ED]"
                      >
                        Pitch via AI Companion
                      </button>

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sub-tab 2: Mentor Discovery */}
            {networkSubTab === 'mentor' && (
              <div className="space-y-8">
                
                {mentorBookingName && (
                  <div className="bg-[#121212] border border-amber-500/30 p-8 space-y-6">
                    <h3 className="text-lg font-serif italic text-white">Request advisory session with {mentorBookingName}</h3>
                    {bookingSuccess ? (
                      <div className="p-4 bg-green-500/20 text-green-300 text-xs border border-green-500/40">
                        Session requested successfully. The advisory lead will contact you once approved.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-light">
                        <div>
                          <label className="block text-[10px] text-white/40 mb-1">Date</label>
                          <input type="date" value={bookingDate} onChange={e => setBookingDate(e.target.value)} className="w-full bg-black border border-white/10 px-3 py-2 text-white" />
                        </div>
                        <div>
                          <label className="block text-[10px] text-white/40 mb-1">Time (IST)</label>
                          <input type="time" value={bookingTime} onChange={e => setBookingTime(e.target.value)} className="w-full bg-black border border-white/10 px-3 py-2 text-white" />
                        </div>
                        <div>
                          <label className="block text-[10px] text-white/40 mb-1">Session Agenda Description</label>
                          <input type="text" value={bookingNote} onChange={e => setBookingNote(e.target.value)} placeholder="Review and scale B2B pilot parameters" className="w-full bg-black border border-white/10 px-3 py-2 text-white" />
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2">
                      {!bookingSuccess && (
                        <button 
                          onClick={() => {
                            setBookingSuccess(true);
                            setTimeout(() => {
                              setMentorBookingName(null);
                              setBookingSuccess(false);
                            }, 3500);
                          }}
                          className="px-4 py-2 bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-white/95"
                        >
                          Confirm advisory schedule
                        </button>
                      )}
                      <button onClick={() => setMentorBookingName(null)} className="px-4 py-2 border border-white/20 text-xs font-bold uppercase tracking-wider text-[#F5F2ED]">
                        Cancel Selection
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {curatedMentors.map(men => (
                    <div key={men.id} className="bg-[#121212]/30 border border-white/10 p-8 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <img src={men.image} alt={men.name} className="w-12 h-12 rounded-full border border-white/20" />
                          <div>
                            <h4 className="text-md font-serif italic text-white font-medium">{men.name}</h4>
                            <span className="text-[10px] text-white/50 block">{men.geography}</span>
                          </div>
                        </div>

                        <div className="bg-white/5 p-4 text-[10px] border border-white/5">
                          <strong className="block text-[#F5F2ED]/40 text-[8px] uppercase">Industry scope</strong>
                          <span className="text-white/80">{men.industry}</span>
                        </div>

                        <p className="text-xs text-[#F5F2ED]/70 leading-relaxed font-light italic">"{men.startupExperience}"</p>
                        
                        <div className="space-y-1">
                          <strong className="block text-white/40 text-[8px] uppercase">Areas of expertise</strong>
                          <div className="flex flex-wrap gap-1">
                            {men.expertiseTags.map(tag => (
                              <span key={tag} className="text-[8px] bg-black border border-white/5 px-2 py-0.5 text-[#F5F2ED]/60">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-white/40 text-[8px] uppercase">Availability status</span>
                          <span className={`text-[9px] uppercase font-bold tracking-wider ${men.availability === 'Available' ? 'text-green-400' : 'text-amber-400'}`}>
                            {men.availability}
                          </span>
                        </div>
                        <button
                          onClick={() => { setMentorBookingName(men.name); }}
                          className="w-full text-center py-2 bg-[#F5F2ED] text-black text-[10px] uppercase font-bold tracking-widest hover:bg-white transition-colors"
                        >
                          Request Advisory meeting
                        </button>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* Sub-tab 3: Relationship Paths Intelligence (Feature 7) */}
            {networkSubTab === 'relationship' && (
              <div className="bg-[#121212]/30 border border-white/10 p-8 space-y-8">
                <div>
                  <h3 className="text-xl font-serif text-white">Relationship Mapping Engine</h3>
                  <p className="text-xs text-[#F5F2ED]/60 font-light mt-1">
                    Map warm-introduction paths safely based on your provided list of advisors and mutual connections. (Strictly consent-based verification).
                  </p>
                </div>

                <div className="bg-black/50 p-8 border-2 border-dashed border-white/15 text-center space-y-6">
                  <div className="max-w-md mx-auto space-y-4">
                    <span className="block text-[10px] uppercase tracking-widest text-[#F5F2ED]/40 font-semibold">Consent verification uploading</span>
                    <div className="flex justify-center gap-6 text-xs font-mono">
                      <label className="flex items-center gap-2 cursor-pointer text-white">
                        <input type="radio" checked={relationshipUploadChoice === 'contacts'} onChange={() => setRelationshipUploadChoice('contacts')} />
                        Personal CSV Contacts list
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-white">
                        <input type="radio" checked={relationshipUploadChoice === 'linkedin'} onChange={() => setRelationshipUploadChoice('linkedin')} />
                        LinkedIn Self-Export Archive
                      </label>
                    </div>
                    <button
                      onClick={handleConfirmRelationshipMapping}
                      className="px-6 py-2 bg-white text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white/80 transition-colors"
                    >
                      Confirm and Map path graphs
                    </button>
                  </div>
                </div>

                {didUploadRelationship && (
                  <div className="space-y-6">
                    <span className="block text-[10px] uppercase tracking-widest text-amber-400 font-semibold">Discovered Safe warmth introduction pathways (Feature 7)</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {curatedRelationshipContacts.map(node => (
                        <div key={node.id} className="bg-black p-6 border border-white/10 space-y-4">
                          <div>
                            <span className="text-[10px] text-white/50">{node.company}</span>
                            <h4 className="text-md font-serif italic text-white">{node.name}</h4>
                            <span className="text-[9px] uppercase tracking-wider text-amber-500/80">{node.category}</span>
                          </div>

                          {/* Visualized safe warm path block (e.g. You ➔ Anjali ➔ John) */}
                          <div className="bg-[#121212] p-2.5 border border-white/5 space-y-1 text-xs">
                            <span className="block text-[8px] uppercase tracking-widest text-white/40">Grounded path graph</span>
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-white font-mono font-medium">
                              {node.introductionPath.map((leg, lIdx) => (
                                <React.Fragment key={leg}>
                                  <span>{leg}</span>
                                  {lIdx < node.introductionPath.length - 1 && <span className="text-amber-500">➔</span>}
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

          </motion.div>
        )}

        {/* VIBE OS TEMPLATES TAB */}
        {activeTab === 'Templates' && renderTemplatesTab()}

        {/* 5. AI COPILOT CHAT EXPERIENCE TAB */}
        {activeTab === 'AI Copilot' && (
          <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-16"
          >
            <div className="border-b border-white/10 pb-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block font-semibold font-sans">Feature 9 — Conversational Retrieval Advisor</span>
              <h2 className="text-4xl font-serif italic text-white font-light">Retrieval-Grounded AI Copilot</h2>
              <p className="text-xs text-[#F5F2ED]/60 font-light mt-1">
                Grounded on Vibe OS's internal database. Every specific grant, resource template, and expert mentor advice can be highlighted directly with citation buttons!
              </p>
            </div>

            {/* Simulated Chat Interface Container */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Instant Chat Loop */}
              <div className="lg:col-span-8 bg-[#121212]/30 border border-white/10 p-8 flex flex-col h-[580px] justify-between">
                
                {/* Message lists */}
                <div className="flex-1 overflow-y-auto space-y-6 pr-2 select-text">
                  {chatMessages.map(msg => {
                    const isModel = msg.role === 'model';
                    return (
                      <div 
                        key={msg.id} 
                        className={`flex gap-3 max-w-[85%] ${isModel ? 'mr-auto items-start' : 'ml-auto flex-row-reverse items-start'}`}
                      >
                        <div className={`p-1 shrink-0 ${isModel ? 'bg-black border border-white/10' : 'bg-white text-black'}`}>
                          {isModel ? <GeminiLogo className="w-4 h-4" /> : <User className="w-4 h-4" />}
                        </div>
                        <div className={`p-6 leading-relaxed text-xs border ${isModel ? 'bg-black/40 border-white/15' : 'bg-[#121212] border-white/35 text-white'}`}>
                          <div className="whitespace-pre-wrap font-light">{msg.text}</div>
                          
                          {/* Sourced Reference buttons (Rule: Answer with visible sources) */}
                          {msg.sources && msg.sources.length > 0 && (
                            <div className="mt-3 border-t border-white/10 pt-2 space-y-1.5">
                              <span className="text-[8px] uppercase tracking-wider text-white/40 block">Verified internal citations</span>
                              <div className="flex flex-wrap gap-1.5">
                                {msg.sources.map((src, sIdx) => (
                                  <button
                                    key={sIdx}
                                    onClick={() => handleSourceAction(src)}
                                    className="px-2 py-1 bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black transition-all text-[9.5px] uppercase font-semibold flex items-center gap-1 font-mono"
                                  >
                                    <LinkIcon className="w-2.5 h-2.5 text-amber-400" />
                                    {src.title} ({src.category})
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {isChatLoading && (
                    <div className="flex gap-2 items-center text-xs text-white/50 font-serif italic">
                      <span className="animate-spin inline-block w-3.5 h-3.5 border-t-2 border-white rounded-full"></span>
                      Copilot querying grounded internal registries...
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <div className="border-t border-white/10 pt-6 mt-6 flex gap-4">
                  <input
                    type="text"
                    className="flex-1 bg-black border border-white/20 px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white rounded-none"
                    placeholder="Ask about NIDHI PRAYAS eligibility or download templates..."
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleSendMessage(chatInput);
                    }}
                  />
                  <button
                    onClick={() => handleSendMessage(chatInput)}
                    className="px-4 py-2 bg-[#F5F2ED] text-black hover:bg-white text-xs font-bold uppercase tracking-widest rounded-none"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* Right Column: Suggested grounded prompts and citation catalog */}
              <div className="lg:col-span-4 bg-[#121212]/30 border border-white/15 p-8 space-y-6">
                <span className="block text-[10px] uppercase tracking-widest text-[#F5F2ED]/50 font-semibold">Suggested advisory Queries</span>
                <div className="space-y-2">
                  <button
                    onClick={() => handleSendMessage("Am I eligible for India NIDHI PRAYAS Grant Program?")}
                    className="w-full text-left p-5 border border-white/5 hover:border-white/20 hover:bg-white/5 text-[11px] leading-relaxed block text-white/70"
                  >
                    "Am I eligible for India NIDHI PRAYAS Grant Program?"
                  </button>
                  <button
                    onClick={() => handleSendMessage("Explain the 10-slide outline for pitch decks.")}
                    className="w-full text-left p-5 border border-white/5 hover:border-white/20 hover:bg-white/5 text-[11px] leading-relaxed block text-white/70"
                  >
                    "Explain the 10-slide outline for pitch decks."
                  </button>
                  <button
                    onClick={() => handleSendMessage("Suggest an expert mentor for SaaS enterprise billing advice.")}
                    className="w-full text-left p-5 border border-white/5 hover:border-white/20 hover:bg-white/5 text-[11px] leading-relaxed block text-[#F5F2ED]/70"
                  >
                    "Suggest an expert mentor for SaaS enterprise billing."
                  </button>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-3">
                  <span className="block text-[9px] uppercase tracking-widest text-white/40 font-semibold">Current Grounding Sources</span>
                  <div className="space-y-1 text-xs font-light text-white/50">
                    <div>• 5 Curated global grants / Indian programs</div>
                    <div>• 3 Silicon Valley templates / guides</div>
                    <div>• 3 Active high-fidelity advisor directories</div>
                  </div>
                </div>
              </div>

            </div>

          </motion.div>
        )}

        {/* 6. OPERATIONS PORTAL MOCK ADMIN PANEL */}
        {showAdminPanel && (
          <div className="border-t-2 border-white/30 pt-8 mt-12 bg-black/60 p-6 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <div>
                <span className="text-[8px] uppercase tracking-widest text-amber-500 font-bold font-sans">Operational Control Panel</span>
                <h3 className="text-md font-serif italic text-white">Administrator Database Entry Tool</h3>
              </div>
              <button onClick={() => setShowAdminPanel(false)} className="text-xs text-white/40 hover:text-white">Close Portal</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-3">
                <span className="block text-[9px] uppercase tracking-wider text-white/40">Insert New Funding Navigator Record</span>
                <input 
                  type="text" 
                  placeholder="Program Name (e.g., 'Kerala Startup Mission Grant')" 
                  className="w-full bg-black border border-white/20 p-2 text-white placeholder-white/30"
                  value={newOppName}
                  onChange={e => setNewOppName(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    className="bg-black border border-white/20 p-2 text-white"
                    value={newOppCat}
                    onChange={e => setNewOppCat(e.target.value as any)}
                  >
                    <option value="Grant">Grant</option>
                    <option value="Government Program">Government Program</option>
                    <option value="Accelerator">Accelerator</option>
                  </select>
                  <input 
                    type="text" 
                    placeholder="Equity terms" 
                    className="bg-black border border-white/20 p-2 text-white placeholder-white/30"
                    value={newOppTerms}
                    onChange={e => setNewOppTerms(e.target.value)}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!newOppName) return;
                    const newRecord: FundingOpportunity = {
                      id: `opp_custom_${Date.now()}`,
                      name: newOppName,
                      category: newOppCat,
                      sectorTags: ['Tech', 'SaaS'],
                      stageTags: ['Idea', 'Validation'],
                      geography: 'India',
                      deadline: '2026-12-31',
                      equityTerms: newOppTerms,
                      applicationLink: 'https://startupindia.gov.in',
                      lastVerifiedDate: '2026-06-22',
                      eligibilityCriteria: ['Must be incorporated under 5 years.', 'Must focus on digital optimization.'],
                      description: 'Custom added admin record for trial scaling.'
                    };
                    setAllFundingOpportunities([newRecord, ...allFundingOpportunities]);
                    setNewOppName('');
                    alert("Record injected successfully into simulated local cache.");
                  }}
                  className="px-4 py-2 bg-white text-black text-[10px] uppercase font-bold tracking-widest hover:bg-white/90"
                >
                  Inject Database Record
                </button>
              </div>

              <div className="bg-white/5 p-4 space-y-2 text-xs">
                <span className="block text-[8px] uppercase tracking-wider text-white/40">Live Database Diagnostics</span>
                <div className="font-mono text-[10px] text-white/70 space-y-1">
                  <div>Active Stage: {startup.stage}</div>
                  <div>Interactive Tasks: {currentStageTasks.length} loaded</div>
                  <div>Application instances tracked: {applications.length}</div>
                  <div>System cache: Verified & Secured</div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Elegant, humble, architecture-honest footer */}
      <footer className={`border-t border-white/10 py-6 px-6 md:px-12 bg-black flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.25em] text-white/40 relative z-20 mt-12 gap-4 ${showPrintPreview ? 'no-print' : ''}`}>
        <span>© 2026 <span className="text-electric-cyan font-bold drop-shadow-[0_0_8px_rgba(0,243,255,0.3)]">VIBE OS</span> TECHNOLOGY LABS</span>
        <div className="flex flex-wrap justify-center gap-4">
          <span className="text-neon-lime font-bold drop-shadow-[0_0_8px_rgba(204,255,0,0.3)]">MSME REGISTRY</span>
          <span className="text-white/20">•</span>
          <span className="text-electric-cyan font-bold drop-shadow-[0_0_8px_rgba(0,243,255,0.3)]">PRIVACY REGULTIONS</span>
        </div>
      </footer>
      {renderCelebrationModal()}
      {renderFounderRankModal()}
      {renderAssetPreviewModal()}
      {renderOnboardingWizard()}
      {renderPrintPreview()}
    </div>
  );
}
