import { 
  RoadmapTask, 
  ResourceItem, 
  FundingOpportunity, 
  InvestorProfile, 
  MentorProfile, 
  ConnectionNode, 
  RadarFeedItem,
  StartupStage
} from './types';

// Let's seed complete standard roadmaps for all five stages
export const curatedRoadmaps: { [stage in StartupStage]: RoadmapTask[] } = {
  'Idea': [
    {
      id: 'r_idea_1',
      week: 1,
      title: 'Conduct 20 Customer Discovery Interviews',
      description: 'Find active pain points without selling anything. Ask open questions about past behavior instead of hypothetical futures.',
      status: 'Pending',
      resourceIds: ['res_guide_interviews']
    },
    {
      id: 'r_idea_2',
      week: 2,
      title: 'Analyze & Synthesize Interview Signals',
      description: 'Document the three single most painful issues expressed. Match them with your initial value proposition.',
      status: 'Pending',
      resourceIds: ['res_lean_canvas']
    },
    {
      id: 'r_idea_3',
      week: 3,
      title: 'Formulate Lean Canvas V1',
      description: 'Document your customer segment, early adopters, problem, solution, unique value proposition, and key metrics.',
      status: 'Pending',
      resourceIds: ['res_lean_canvas']
    },
    {
      id: 'r_idea_4',
      week: 4,
      title: 'Define MVP Feature Ceiling',
      description: 'Cut out 80% of what you think you need. Define a single-feature prototype that can prove core utility.',
      status: 'Pending',
      resourceIds: ['res_mvp_prioritization']
    }
  ],
  'Validation': [
    {
      id: 'r_val_1',
      week: 1,
      title: 'Build smoke test landing page',
      description: 'Set up an elegant page detailing the core value proposition with a "Join Waitlist" or "Request Early Access" button.',
      status: 'Pending',
      resourceIds: ['res_waitlist_landing']
    },
    {
      id: 'r_val_2',
      week: 2,
      title: 'Deploy micro-targeting ads',
      description: 'Spend a small budget ($50-$100) running laser-focused ads on LinkedIn, Twitter, or Meta to drive waitlist impressions.',
      status: 'Pending',
      resourceIds: ['res_waitlist_landing']
    },
    {
      id: 'r_val_3',
      week: 3,
      title: 'Perform 10 user usability walkthroughs',
      description: 'Walk target users through raw Figma wireframes. Observe where they click, where they get stuck, and listen to visual concerns.',
      status: 'Pending',
      resourceIds: ['res_pitch_deck']
    },
    {
      id: 'r_val_4',
      week: 4,
      title: 'Gather verbal pre-orders or Letters of Intent (LOI)',
      description: 'For B2B, secure at least 3 signed Letters of Intent. For B2C, target a 10%+ waitlist-to-email signup rate.',
      status: 'Pending',
      resourceIds: ['res_legal_loi']
    }
  ],
  'MVP': [
    {
      id: 'r_mvp_1',
      week: 1,
      title: 'Configure Development Environment and Boilers',
      description: 'Set up your main Git repositories, environment structures, hosting proxies, and continuous delivery blocks.',
      status: 'Pending',
      resourceIds: ['res_stack_guide']
    },
    {
      id: 'r_mvp_2',
      week: 2,
      title: 'Implement Core Integration Flow',
      description: 'Develop the absolute core loop (e.g., if it is an AI planner, make the single planning prompt active and returnable).',
      status: 'Pending',
      resourceIds: ['res_stack_guide']
    },
    {
      id: 'r_mvp_3',
      week: 3,
      title: 'Assemble Signups & Local State caching',
      description: 'Deploy direct user login credentials or standard localStorage fallback to save settings and onboarding configurations.',
      status: 'Pending',
      resourceIds: ['res_stack_guide']
    },
    {
      id: 'r_mvp_4',
      week: 4,
      title: 'Soft Launch to Waitlist Enrollees',
      description: 'Invite your first 50 early waitlisted users to try the system. Monitor bounce issues and crash metrics heavily.',
      status: 'Pending',
      resourceIds: ['res_waitlist_landing']
    }
  ],
  'Revenue': [
    {
      id: 'r_rev_1',
      week: 1,
      title: 'Integrate Payments & Stripe Gateways',
      description: 'Establish robust pricing packages (e.g. freemium, weekly, premium) and wire subscription flows.',
      status: 'Pending',
      resourceIds: ['res_financial_model']
    },
    {
      id: 'r_rev_2',
      week: 2,
      title: 'Launch a Launchpad Promotion (Product Hunt etc)',
      description: 'Assemble rich screenshots, a 1-minute demo video, and descriptions to launch on Product Hunt, Hacker News, and newsletters.',
      status: 'Pending',
      resourceIds: ['res_pitch_deck']
    },
    {
      id: 'r_rev_3',
      week: 3,
      title: 'Setup Customer Feedback Loops & Intercom',
      description: 'Setup standard in-app feedback buttons and crash reports. Reply to every query in under 2 hours.',
      status: 'Pending',
      resourceIds: ['res_guide_interviews']
    },
    {
      id: 'r_rev_4',
      week: 4,
      title: 'Analyze Unit Economics and CAC vs. LTV',
      description: 'Understand how much it costs to acquire a customer (CAC) versus the lifetime value (LTV). Refine margins.',
      status: 'Pending',
      resourceIds: ['res_financial_model']
    }
  ],
  'Fundraising': [
    {
      id: 'r_fund_1',
      week: 1,
      title: 'Build standard 10-slide Pitch Deck',
      description: 'Detail: Problem, Solution, Market Size, Traction, Technology, Core Team, Financials, and Ask.',
      status: 'Pending',
      resourceIds: ['res_pitch_deck']
    },
    {
      id: 'r_fund_2',
      week: 2,
      title: 'Clean Financial Projections & Cap Table',
      description: 'Generate standard 3-year sheet projections detailing revenues, direct costs, salaries, server cost, and dilution math.',
      status: 'Pending',
      resourceIds: ['res_financial_model']
    },
    {
      id: 'r_fund_3',
      week: 3,
      title: 'Curate List of 30 Warm Targets',
      description: 'Research pre-seed/seed investors specializing in your stage, check size, and sector. Map paths for introductions.',
      status: 'Pending',
      resourceIds: ['res_legal_loi']
    },
    {
      id: 'r_fund_4',
      week: 4,
      title: 'Kickoff investor pitches and handle Data Room',
      description: 'Set up an elegant Notion or Google Drive Data Room containing corporate entity registrations, LOIs, and cap table models.',
      status: 'Pending',
      resourceIds: ['res_pitch_deck']
    }
  ]
};

// Curated resources
export const curatedResources: ResourceItem[] = [
  {
    id: 'res_guide_interviews',
    category: 'Guides',
    title: 'Customer Discovery Mastery: "The Mom Test"',
    description: 'A comprehensive playbook for talking to customers about problems without receiving polite lies.',
    contentTemplate: `### Conducting Customer Discovery ("The Mom Test" Framework)

To build a product people want, you must discuss their actual daily workflows rather than presenting your startup idea. People naturally want to be supportive, which leads to polite but dangerous lies ("Oh yes, I would absolutely buy that!").

#### Rules to Follow:
1. **Talk about their life, not your idea:** Ask how they currently deal with the issue, how much they spent to resolve it, and what tools they use.
2. **Ask about specifics in the past, never generics about the future:** Instead of "Would you pay for a tool that organizes documents?", ask *"How did you organize your files last week? What went wrong?"*
3. **Talk less, listen more:** Keep your mouth shut. Let them complain. The gold is in their frustration.

#### Standard Interview Script:
- *"What is the hardest part about [doing your task]?"*
- *"Can you walk me through the last time you had to deal with that?"*
- *"How did you try to solve it? Why didn't that work?"*
- *"How much do you pay right now to deal with this problem?"*
`,
    downloadLabel: 'Download Interview Guide.pdf'
  },
  {
    id: 'res_lean_canvas',
    category: 'Guides',
    title: 'Interactive Lean Canvas Template',
    description: 'A 1-page startup blueprint template that entirely replaces the archaic, slow 40-page traditional business plan.',
    contentTemplate: `### The 1-page Lean Canvas Blueprint

Instead of wasting weeks writing a detailed business plan that will change tomorrow, map your business model on a single high-visibility canvas.

#### Nine Blocks to Fill:
1. **Problem:** Map the top 3 critical struggles of your customer segment.
2. **Customer Segments:** Target audience. Who is your *early adopter* who needs this today?
3. **Unique Value Proposition (UVP):** A clear, compelling message explaining why you are different and worth attention.
4. **Solution:** Top 3 features that directly solve the listed problems.
5. **Channels:** Paths to reach customers (organic SEO, cold email, paid ads, communities).
6. **Revenue Streams:** Subscription, usage fees, licensing margins.
7. **Cost Structure:** Platform costs, dev hourly costs, marketing channels.
8. **Key Metrics:** The single rate that proves value (signups, active retention, revenue growth).
9. **Unfair Advantage:** Something that cannot be easily copied or bought.
`,
    downloadLabel: 'Template_Lean_Canvas.xlsx'
  },
  {
    id: 'res_mvp_prioritization',
    category: 'Guides',
    title: 'Feature Prioritization Matrix (MoSCoW)',
    description: 'A mathematical and structural framework to cut down features and design a launchable version in under 3 weeks.',
    contentTemplate: `### MoSCoW Feature Prioritization Model

Do not build a bloated MVP. Prioritize ruthlessly:

- **Must Have (M):** Essential. If this feature is missing, the product cannot operate or is useless.
- **Should Have (S):** Important but not vital on day one. Has high value but can be done manually or delayed.
- **Could Have (C):** Nice-to-have additions. Simple styling or delightful bonus widgets.
- **Won't Have (W):** Explicitly excluded from the MVP scope. Put these on your backlog for later iterations.

#### The MVP Golden Ratio:
- Ensure **Must Haves** make up less than 60% of total team hours.
- Put everything else into **Should** or **Could** lists, to be added only when the MVP receives positive validation.
`
  },
  {
    id: 'res_waitlist_landing',
    category: 'Guides',
    title: 'Lighweight Landing Page Frameworks',
    description: 'How to structure high-converting landing pages that collect emails and prove real customer interest.',
    contentTemplate: `### High-Converting Waitlist Landing Page Checklist

Your page should load in under 1.5 seconds, be perfectly optimized for mobile screens, and have one single call-to-action (CTA).

#### The Layout Blueprint:
1. **Hero Headline:** Highly visible UVP. Explain exactly what your product does in 8-12 words (e.g., *"Convert meeting notes into formatted action items in 1 click."*).
2. **Sub-headline:** Expand on how it works and what pain it eliminates.
3. **Single Form Input:** Email address input + crisp CTA button ("Get Invite" or "Join 200+ Founders").
4. **Social Proof (Optional):** "Trusted by founders at YC, Techstars" or user testimonials.
5. **Three Feature Cards:** Visual bullets explaining the core value.
6. **Footer:** Simple links, copyright, privacy.
`
  },
  {
    id: 'res_legal_loi',
    category: 'Legal',
    title: 'Standard B2B Letter of Intent (LOI) Template',
    description: 'Non-binding intent template designed to prove pre-launch enterprise demand for pilots.',
    contentTemplate: `### B2B Non-Binding Letter of Intent (LOI)

This document represents a non-binding expression of interest from a potential customer to participate in a pilot program when the product launches. It showcases incredible commercial validation to seed investors.

#### Standard LOI Structure:
1. **The Core Agreement:** "[Customer Company] intends to pilot the [Startup Product] for a period of [e.g., 30 Days] starting on [Target Launch Date]."
2. **Success Metrics:** "The pilot will be deemed successful if it achieves [e.g., 30% reduction in reporting overhead]."
3.非**Commercial Term Options:** "Upon successful pilot completion, [Customer Company] intends to transition to a paid license at a rate of $[Pricing] per user/month, subject to final legal contract review."
4. **Purely Non-Binding Clause:** "Both parties acknowledge that this Letter of Intent is entirely non-binding and commits neither party to any financial transaction or stock assignment."
`,
    downloadLabel: 'B2B_Pilot_LOI_Template.docx'
  },
  {
    id: 'res_pitch_deck',
    category: 'Pitch Decks',
    title: 'Standard Silicon Valley 10-Slide Deck Outline',
    description: 'The exact pitch format used by Airbnb, Uber, and YouTube to raise their first $1.5M.',
    contentTemplate: `### The 10-Slide Seed Pitch Deck Architecture

Avoid 30-slide presentations. Investors have a 3-minute attention span. Build exactly these slides:

1. **Title:** Compelling tagline, startup logo, founder contacts.
2. **Problem:** The massive, painful, expensive issue affecting millions of people.
3. **Solution:** Your elegant software proposal. How does it make life 10x better?
4. **Market Opportunity:** TAM, SAM, SOM calculations showing a path to $1B+.
5. **Product / Demo:** 3 gorgeous screenshots or single-click video walk-through showing magic moments.
6. **Traction:** Solid metrics proving growth (waitlist size, active daily retention, pilot revenues).
7. **Business Model:** How you charge, CAC, LTV, pricing packages.
8. **Competition Grid:** A matrix showing why you win against direct and indirect alternatives.
9. **The Team:** Why this specific group of founders is uniquely qualified to execute.
10. **The Ask:** Target investment amount (e.g. "Raising $750k") and what milestones it buys (e.g. "Reach $15k MRR").
`
  },
  {
    id: 'res_financial_model',
    category: 'Financial',
    title: 'Clean 3-Year Seed Model & Dilution Cap Table',
    description: 'A pre-configured financial sheet to estimate server expense, employee wages, and dilution percentages.',
    contentTemplate: `### Seed dilution & Financial Model Basics

#### Cap Table Dilution Guidelines:
- In your Pre-seed / Seed round, expect to sell **10% to 20%** of company equity.
- Reserve **10%** of stock pool for future standard employee hires (ESOP pool).
- Ensure co-founders are on a **4-year vesting schedule with a 1-year cliff** to protect the company.

#### Core Expenses to Track:
- **Salaries:** Typically 70% of early-stage funds.
- **Infrastructure (AWS/GCP/OpenAI APIs):** Ensure dynamic scale calculations based on active visitor numbers.
- **Customer Acquisition Cost (CAC):** Ad budgets, referral schemes.
- **General/Admin:** Legal setups, accounting software, workspace rentals.
`,
    downloadLabel: 'Startup_Financial_Projections_Template.xlsx'
  },
  {
    id: 'res_stack_guide',
    category: 'Guides',
    title: 'Modern Boilerplate Registries & Web builders',
    description: 'Curated listing of quick code generators, scaffolding packages (Vite, Next, Supabase) and host tools.',
    contentTemplate: `### Developer Setup Guide

Accelerate development by using robust starter skeletons:

#### Client:
- **Vite + React + Tailwind CSS:** Fast, high-performance, and lightweight.
- **Shadcn UI:** Reusable visual cards, tables, inputs, modal containers.

#### Backend:
- **Express / Node.js + TSX:** Fast TypeScript servers that build cleanly.
- **Supabase / Firebase:** Zero-maintenance backend, authorization, and cloud databases.

#### Hosting:
- **Vercel / Netlify:** Unbeatable client deployments with automatic continuous integration.
- **Cloud Run (GCP) / Render:** Fast, secure container hosts for backend Express APIs.
`
  }
];

// Curated verified funding database, including heavy India-specific programs
export const curatedFundingOpportunities: FundingOpportunity[] = [
  {
    id: 'fund_nidhi_prayas',
    name: 'NIDHI PRAYAS Program (DST, Gov of India)',
    category: 'Government Program',
    sectorTags: ['Tech', 'Hardware', 'DeepTech', 'IoT', 'Agriculture', 'Healthcare'],
    stageTags: ['Idea', 'Validation'],
    geography: 'India',
    deadline: '2026-09-15',
    equityTerms: '0% Equity (Pure Grant-in-Aid)',
    applicationLink: 'https://www.startupindia.gov.in',
    lastVerifiedDate: '2026-06-15',
    eligibilityCriteria: [
      'Must be an Indian citizen with a registered startup corporate entity.',
      'Must have an innovative hardware-oriented or integrated deeptech prototype concept.',
      'Must be supported by a partner Govt-approved Incubator.'
    ],
    description: 'Support for proof-of-concept, prototyping, and fabrication. Grants up to ₹10 Lakhs (INR 1,000,000) to bridge the gap between idea and prototype.'
  },
  {
    id: 'fund_sisfs',
    name: 'Startup India Seed Fund Scheme (SISFS)',
    category: 'Grant',
    sectorTags: ['SaaS', 'Fintech', 'AgriTech', 'EdTech', 'Social Impact', 'CleanTech', 'DeepTech'],
    stageTags: ['Validation', 'MVP'],
    geography: 'India',
    deadline: 'Rolling (Apply via portal)',
    equityTerms: 'Grants (Up to ₹20 Lakhs) & Debt-Linked / Convertible Debentures (Up to ₹50 Lakhs)',
    applicationLink: 'https://seedfund.startupindia.gov.in',
    lastVerifiedDate: '2026-06-20',
    eligibilityCriteria: [
      'Registered startup recognized by DPIIT, incorporated not more than 2 years ago.',
      'Must have a viable business model, commercialization potential, and original innovation.',
      'Has not received more than ₹10 Lakhs of other central/state government assistance.'
    ],
    description: 'Financing for proof-of-concept, prototype development, product trials, market-entry, and commercialization. Distributed via selected partner incubators nationwide.'
  },
  {
    id: 'fund_ycombinator',
    name: 'Y Combinator (YC) Batch',
    category: 'Accelerator',
    sectorTags: ['SaaS', 'AI', 'Fintech', 'Marketplace', 'HardTech', 'Healthcare', 'Crypto'],
    stageTags: ['Idea', 'Validation', 'MVP', 'Revenue'],
    geography: 'Global',
    deadline: '2026-10-01 (Winter Batch)',
    equityTerms: '$500,000 convertible note ($125,000 for 7% post-money, and $375,000 on an uncapped SAFE with an MFN clause)',
    applicationLink: 'https://www.ycombinator.com/apply',
    lastVerifiedDate: '2026-05-30',
    eligibilityCriteria: [
      'Two or more highly dedicated co-founders with strong technical or domain backgrounds.',
      'Must be willing to temporarily relocate to the Silicon Valley area during the active batch.',
      'High-growth venture profiles demonstrating massive global scale potential.'
    ],
    description: 'The worlds most prestigious startup accelerator. Provides intense 3-month mentoring, an unbeatable peer network, and direct warm intro paths to tier-1 global venture capital funds.'
  },
  {
    id: 'fund_meity_samridh',
    name: 'MeitY SAMRIDH Scheme',
    category: 'Government Program',
    sectorTags: ['Software', 'Tech', 'SaaS', 'AI', 'Fintech'],
    stageTags: ['MVP', 'Revenue'],
    geography: 'India',
    deadline: 'Rolling via designated accelerators',
    equityTerms: 'Matching seed co-investment (Gov equity matching based on accelerator choice)',
    applicationLink: 'https://samridh.meity.gov.in',
    lastVerifiedDate: '2026-06-18',
    eligibilityCriteria: [
      'Indian IT/Software startup with a functional MVP and initial user traction.',
      'Enrolled inside a designated SAMRIDH partner accelerator.',
      'Must be developing scale-oriented digital software solutions.'
    ],
    description: 'The SAMRIDH program provides accelerators with funding up to ₹40 Lakhs (matching investment) to supercharge and scale Indian software startups globally.'
  },
  {
    id: 'fund_spark_fellowship',
    name: 'Thiel Spark Fellowship',
    category: 'Fellowship',
    sectorTags: ['Biotech', 'DeepTech', 'AI', 'Math', 'SaaS', 'Robotics'],
    stageTags: ['Idea', 'Validation'],
    geography: 'Global',
    deadline: '2026-11-15',
    equityTerms: '0% Equity (Pure unrestricted grant)',
    applicationLink: 'https://www.thielfellowship.org',
    lastVerifiedDate: '2026-04-10',
    eligibilityCriteria: [
      'Must be under 23 years of age at the time of application.',
      'Must be willing to drop out of university or college to build your venture full-time.'
    ],
    description: 'Founded by investor Peter Thiel, this program gives $100,000 to visionary young founders who want to build original products and bypass traditional classroom tracks.'
  }
];

// Playbook radar data matching funding updates and sector trends
export const curatedRadarFeed: RadarFeedItem[] = [
  {
    id: 'rad_1',
    title: 'AI Agent Workflows Drive 80% of Pre-seed Tech Funnel',
    description: 'Funding data shows a massive shift from classic chat APIs to multi-agent developer stacks (LangGraph, Autogen) that can run autonomous corporate workflows.',
    type: 'trending_sector',
    date: '2026-06-21'
  },
  {
    id: 'rad_2',
    title: 'Startup India SISFS Seed Funds Allocated to 15 New Tier-2 Incubators',
    description: 'The Indian Government released ₹120 Crores to tier-2 startup hubs in Pune, Jaipur, and Kochi, simplifying accessibility to government-backed pre-revenue grants.',
    type: 'new_grant',
    date: '2026-06-19'
  },
  {
    id: 'rad_3',
    title: 'Climatic Hard-Tech Hub Launches Hardware Accelerator in Chennai',
    description: 'A new Chennai deep-green climate lab is taking hardware-scale applications for a zero-equity design mentorship along with private manufacturing facilities.',
    type: 'upcoming_hackathon',
    date: '2026-06-15'
  },
  {
    id: 'rad_4',
    title: 'Data Privacy Compliance: India DPDP Act enforcement triggers strict rules',
    description: 'Enforcement audits began for SaaS startups. Absolute user consent models must now be implemented back-to-front on local networks to avoid serious penalties.',
    type: 'curated_insight',
    date: '2026-06-10'
  }
];

// High-fidelity active investors & check specifications
export const curatedInvestors: InvestorProfile[] = [
  {
    id: 'inv_1',
    name: 'Prasad Sharma (Aastha Angels)',
    category: 'Angel',
    stagePreference: ['Idea', 'Validation', 'MVP'],
    geography: 'India / Singapore',
    focusAreas: ['SaaS', 'Fintech', 'EdTech', 'Consumer Tech'],
    averageCheckSize: '₹15 Lakhs - ₹50 Lakhs ($20k - $60k)',
    recentInvestments: ['PayStream', 'Edunova Solutions', 'CureCast Health'],
    fundraisingReadinessRequirement: {
      team: 8,
      product: 4,
      market: 7,
      traction: 3
    }
  },
  {
    id: 'inv_2',
    name: 'Bluestone Micro-VC Fund',
    category: 'Micro-VC',
    stagePreference: ['MVP', 'Revenue', 'Fundraising'],
    geography: 'Pan-Asia / Middle East',
    focusAreas: ['B2B SaaS', 'DevTools', 'AI Core Infrastructure', 'Logistics'],
    averageCheckSize: '₹1.5 Crores - ₹4 Crores ($200k - $500k)',
    recentInvestments: ['Locify SaaS', 'DoraAI', 'OmniShip Logistics'],
    fundraisingReadinessRequirement: {
      team: 9,
      product: 8,
      market: 8,
      traction: 7
    }
  },
  {
    id: 'inv_3',
    name: 'Sadhana Venture Capital (SVC)',
    category: 'Venture Capital',
    stagePreference: ['Revenue', 'Fundraising'],
    geography: 'India / US',
    focusAreas: ['Deep Tech', 'AgriTech', 'Climate Tech', 'E-Commerce Platforms'],
    averageCheckSize: '₹8 Crores - ₹25 Crores ($1M - $3M)',
    recentInvestments: ['KrishiFarm Automation', 'SolarGrid India', 'CartFast Pro'],
    fundraisingReadinessRequirement: {
      team: 9,
      product: 9,
      market: 9,
      traction: 9
    }
  }
];

// Beautiful high-fidelity startup mentors list
export const curatedMentors: MentorProfile[] = [
  {
    id: 'men_1',
    name: 'Anjali Nair',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    industry: 'Enterprise Software & SaaS',
    startupStageExpertise: ['Validation', 'MVP', 'Revenue'],
    geography: 'Bengaluru, India',
    expertiseTags: ['B2B Pricing', 'Go-To-Market (GTM)', 'Enterprise Sales', 'Cold Emailing'],
    startupExperience: 'Ex-VP of Growth at SaaS Unicorn. Scaled annual recurring revenues from $100k to $15M in 4 years.',
    availability: 'Available'
  },
  {
    id: 'men_2',
    name: 'Marcus Chen',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    industry: 'Artificial Intelligence & Developers',
    startupStageExpertise: ['Idea', 'Validation', 'MVP'],
    geography: 'San Francisco, US',
    expertiseTags: ['LLM Orchestration', 'RAG Stacks', 'Vercel Deployment', 'Developer Relations'],
    startupExperience: 'Technical Co-founder of YC-backed AI indexing layer. Raised $4.5M seed funding.',
    availability: 'Available'
  },
  {
    id: 'men_3',
    name: 'Vikram Grover',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    industry: 'Consumer Tech & Fintech Platforms',
    startupStageExpertise: ['MVP', 'Revenue', 'Fundraising'],
    geography: 'Mumbai, India',
    expertiseTags: ['Fintech Compliance', 'RBI Regulations', 'Payment Integrations', 'Unit Econ'],
    startupExperience: 'Co-founder of major Indian UPI reconciliation scaleup processing ₹500 Crores monthly.',
    availability: 'Fully Booked'
  }
];

// Relationship intelligence contacts - compliant consent-first layout
export const curatedRelationshipContacts: ConnectionNode[] = [
  {
    id: 'conn_1',
    name: 'Suresh Krishnan',
    title: 'Managing General Partner',
    company: 'Deccan Ventures',
    category: 'Investor',
    linkedinSlug: 'suresh-krishnan-deccan',
    introductionPath: ['You', 'Anjali Nair (Mentor)', 'Suresh Krishnan']
  },
  {
    id: 'conn_2',
    name: 'Dr. Priya Rao',
    title: 'Director of Evaluation Labs',
    company: 'NIDHI PRAYAS Centre, Pune',
    category: 'Mentor',
    linkedinSlug: 'priya-rao-dst',
    introductionPath: ['You', 'Vikram Grover (Mentor)', 'Dr. Priya Rao']
  },
  {
    id: 'conn_3',
    name: 'John Doe',
    title: 'Chief Technical Lead',
    company: 'Stripe Asia Innovators',
    category: 'Customer',
    linkedinSlug: 'johndoe-stripe-dev',
    introductionPath: ['You', 'Anjali Nair (Mentor)', 'John Doe']
  }
];
