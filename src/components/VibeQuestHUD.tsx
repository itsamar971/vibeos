import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  HelpCircle, 
  CheckCircle, 
  Play, 
  ChevronRight, 
  Trophy, 
  Compass, 
  Zap, 
  Cpu, 
  ShieldAlert, 
  Layers, 
  Star,
  Tv,
  Eye,
  Info
} from 'lucide-react';

interface VibeQuestHUDProps {
  activeTab: 'Dashboard' | 'Roadmap' | 'Funding' | 'Network' | 'AI Copilot' | 'Templates';
  setActiveTab: (tab: 'Dashboard' | 'Roadmap' | 'Funding' | 'Network' | 'AI Copilot' | 'Templates') => void;
  startup: {
    name: string;
    stage: string;
    industry: string;
  };
  founder: {
    name: string;
  };
  totalCompletedTasks: number;
  hasRunAudit: boolean;
  applicationsCount: number;
  chatMessagesCount: number;
  didUploadRelationship: boolean;
  openOnboarding: () => void;
  triggerSparkles: () => void;
  tourCompleted: boolean;
  setTourCompleted: (completed: boolean) => void;
}

export default function VibeQuestHUD({
  activeTab,
  setActiveTab,
  startup,
  founder,
  totalCompletedTasks,
  hasRunAudit,
  applicationsCount,
  chatMessagesCount,
  didUploadRelationship,
  openOnboarding,
  triggerSparkles,
  tourCompleted,
  setTourCompleted
}: VibeQuestHUDProps) {
  const [showTour, setShowTour] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  const isDefaultStartup = startup.name === "Vibe OS" && founder.name === "Saahil Shaheed";
  const onboardingDone = founder.name !== "Unconfigured Founder" && !isDefaultStartup;

  // Track Quest Statuses
  const quests = [
    {
      id: 'onboarding',
      title: 'Initialize Custom Profile',
      desc: 'Complete the setup wizard or pre-fill with custom venture verticals.',
      points: 100,
      completed: onboardingDone,
      actionLabel: 'Setup Profile',
      action: () => openOnboarding()
    },
    {
      id: 'audit',
      title: 'Run AI Market Audit',
      desc: 'Run validation metrics to audit carbon footprints & viability scores.',
      points: 150,
      completed: hasRunAudit,
      actionLabel: 'Analyze Now',
      action: () => {
        setActiveTab('Dashboard');
        // Scroll to validation target
        setTimeout(() => {
          const el = document.getElementById('market-feasibility-radar');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    },
    {
      id: 'roadmap',
      title: 'Slay Sprint Playbook',
      desc: 'Complete at least 1 weekly task to earn Vibe points & experience live sparkles.',
      points: 100,
      completed: totalCompletedTasks > 0,
      actionLabel: 'Go to Sprints',
      action: () => setActiveTab('Roadmap')
    },
    {
      id: 'funding',
      title: 'Secure Capital Matching',
      desc: 'Apply or pitch to 1 matching VC or ESG fund to kickstart venture velocity.',
      points: 150,
      completed: applicationsCount > 0,
      actionLabel: 'Find Matches',
      action: () => setActiveTab('Funding')
    },
    {
      id: 'copilot',
      title: 'Consult Vibe OS AI Copilot',
      desc: 'Send a strategic prompt or draft blueprint to the server-side API.',
      points: 200,
      completed: chatMessagesCount > 1,
      actionLabel: 'Consult Copilot',
      action: () => setActiveTab('AI Copilot')
    }
  ];

  const completedCount = quests.filter(q => q.completed).length;
  const progressPercent = Math.round((completedCount / quests.length) * 100);

  // Auto trigger sparkles on 100% completion
  useEffect(() => {
    if (completedCount === quests.length && quests.length > 0) {
      // Small trigger of sparkles for completion
      triggerSparkles();
    }
  }, [completedCount]);

  // Handle Tour Steps
  const tourSteps = [
    {
      tab: 'Dashboard' as const,
      title: '🚀 Command Center (Dashboard)',
      desc: 'This is your startup control room. Monitor real-time CO2 offset tracking, analyze market research, and evaluate overall venture scores.',
      elementId: 'vibe-os-app'
    },
    {
      tab: 'Roadmap' as const,
      title: '🗺️ Interactive Sprints (Roadmap)',
      desc: 'A week-by-week blueprint customized to your stage. Mark tasks complete as you progress to gain experience points and trigger rewards!',
      elementId: 'roadmap-tab-content'
    },
    {
      tab: 'Funding' as const,
      title: '💼 Capital Matching',
      desc: 'Discover matching VC funds, grants, and credit sources aligned to your ESG profile and target region. Submit applications directly.',
      elementId: 'funding-tab-content'
    },
    {
      tab: 'Network' as const,
      title: '👥 Cap-Table Network Builder',
      desc: 'Upload CRM data sheets, track key investor relationships, and request automatic platform introductions to accelerate trust.',
      elementId: 'network-tab-content'
    },
    {
      tab: 'AI Copilot' as const,
      title: '🔮 Generative AI Strategy',
      desc: 'Power your ideas. Prompt the Gemini-backed Copilot to generate immediate code schemas, financial forecasts, and design structures.',
      elementId: 'copilot-tab-content'
    },
    {
      tab: 'Templates' as const,
      title: '📄 Interactive Pitch Decks & Frameworks',
      desc: 'Generate, preview, and download custom ESG term sheets, legal paperwork, and pitch narratives directly with live state values.',
      elementId: 'templates-tab-content'
    }
  ];

  const startTour = () => {
    setShowTour(true);
    setTourStep(0);
    setActiveTab(tourSteps[0].tab);
  };

  const nextTourStep = () => {
    if (tourStep < tourSteps.length - 1) {
      const nextStep = tourStep + 1;
      setTourStep(nextStep);
      setActiveTab(tourSteps[nextStep].tab);
    } else {
      // Finished!
      setShowTour(false);
      setTourCompleted(true);
      triggerSparkles();
    }
  };

  const skipTour = () => {
    setShowTour(false);
  };

  return (
    <div className="space-y-8">
      {/* Platform Gamified Progress Card */}
      <div className="bg-gradient-to-r from-black/80 to-[#0c0d10] border border-white/10 p-8 rounded-none relative overflow-hidden group glow-vibe">
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-electric-cyan/10 to-transparent blur-2xl pointer-events-none"></div>
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative">
          <div className="space-y-3 max-w-lg">
            <div className="flex items-center gap-2">
              <span className="text-[9px] uppercase tracking-[0.25em] text-electric-cyan font-mono font-bold">
                // PLATFORM ADOPTION MISSION
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neon-lime animate-pulse"></span>
            </div>
            
            <h2 className="text-xl md:text-2xl font-serif text-white tracking-tight">
              Master Vibe OS and Level Up
            </h2>
            <p className="text-xs text-white/70 leading-relaxed font-light">
              Welcome, founder! Gain VIBE Points by completing high-value venture quests. Get to 100% to prove your startup's operational maturity.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={startTour}
                className="px-4 py-2 bg-white text-black text-[10px] uppercase font-bold tracking-widest hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                Start Interactive System Tour
              </button>
              
              {tourCompleted ? (
                <div className="flex items-center gap-1.5 text-[9px] text-neon-lime uppercase font-mono bg-neon-lime/10 border border-neon-lime/20 px-2.5 py-1">
                  <Trophy className="w-3.5 h-3.5 text-neon-lime" />
                  System Tour Completed (+300 VIBE)
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-[9px] text-white/50 uppercase font-mono border border-white/10 px-2.5 py-1">
                  <Star className="w-3 h-3 text-white/30 animate-pulse" />
                  Tour rewards: 300 PTS
                </div>
              )}
            </div>
          </div>

          {/* Gamified HUD Display */}
          <div className="w-full lg:w-72 bg-black/60 border border-white/10 p-6 space-y-4 font-mono text-[10px]">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="text-white/40 uppercase tracking-wider text-[8px]">Adoption Rank:</span>
              <span className="text-electric-cyan font-bold">
                {progressPercent === 100 ? '⭐ UNICORN CHAMPION' : progressPercent >= 60 ? '⚡ MOAT BUILDER' : '🔰 SEED FOUNDER'}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-white/50">Venture Tasks:</span>
                <span className="text-white font-semibold">{completedCount} of {quests.length}</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full h-2 bg-white/5 border border-white/15 overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-neon-lime to-electric-cyan"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
              <div className="flex justify-between items-center text-[8px] text-white/30 pt-0.5">
                <span>0% BASIC</span>
                <span className="text-white/60 font-semibold">{progressPercent}% SYSTEM VELOCITY</span>
                <span>100% MAXIMUM</span>
              </div>
            </div>

            {completedCount === quests.length && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-neon-lime/10 border border-neon-lime/30 p-2 text-center text-[9px] text-neon-lime font-bold uppercase tracking-wider animate-pulse"
              >
                🎉 Platform fully gamified & unlocked!
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Quest Tasks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {quests.map((quest, idx) => (
          <div 
            key={quest.id} 
            className={`bg-[#101114] border p-6 flex flex-col justify-between space-y-4 relative group transition-all duration-300 ${
              quest.completed 
                ? 'border-neon-lime/30 bg-[#0c100e]/70' 
                : 'border-white/5 hover:border-white/15 hover:bg-[#14151a]'
            }`}
          >
            {/* Overlay glow for completed state */}
            {quest.completed && (
              <div className="absolute top-0 left-0 w-1.5 h-full bg-neon-lime"></div>
            )}

            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-[8px] font-mono tracking-widest text-white/30 block uppercase">// QUEST_0{idx + 1}</span>
                {quest.completed ? (
                  <CheckCircle className="w-4 h-4 text-neon-lime fill-neon-lime/10" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center text-[8px] text-white/50 font-bold">
                    {idx + 1}
                  </div>
                )}
              </div>

              <h4 className={`text-xs font-serif font-bold tracking-tight ${quest.completed ? 'text-white/70 line-through' : 'text-white'}`}>
                {quest.title}
              </h4>
              <p className="text-[10px] text-white/40 font-sans leading-relaxed font-light">
                {quest.desc}
              </p>
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between font-mono text-[9px]">
              <span className={`font-bold ${quest.completed ? 'text-neon-lime/60' : 'text-electric-cyan'}`}>
                +{quest.points} VIBE
              </span>
              
              {!quest.completed ? (
                <button 
                  onClick={quest.action}
                  className="text-white/70 hover:text-white font-bold flex items-center gap-0.5 group/btn cursor-pointer"
                >
                  {quest.actionLabel}
                  <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              ) : (
                <span className="text-neon-lime font-bold text-[8px] uppercase tracking-widest bg-neon-lime/10 px-1.5 py-0.5">
                  DONE
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Guided Tour Interactive Overlay Modals */}
      <AnimatePresence>
        {showTour && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0e0f12] border border-white/20 max-w-lg w-full p-6 space-y-6 shadow-2xl relative font-mono text-xs"
            >
              <div className="flex justify-between items-center border-b border-white/15 pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-electric-cyan animate-spin-slow" />
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Vibe OS Guided Tour</h3>
                    <span className="text-[9px] text-white/40 uppercase">Step {tourStep + 1} of {tourSteps.length}</span>
                  </div>
                </div>
                <button 
                  onClick={skipTour}
                  className="text-[9px] text-white/40 hover:text-white uppercase tracking-widest"
                >
                  ✕ Skip
                </button>
              </div>

              {/* Progress Steps Indicator */}
              <div className="flex gap-1 h-1.5 w-full bg-white/5">
                {tourSteps.map((_, index) => (
                  <div 
                    key={index} 
                    className={`h-full flex-1 transition-all duration-300 ${
                      index <= tourStep ? 'bg-electric-cyan shadow-[0_0_8px_rgba(0,210,255,0.5)]' : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>

              <div className="space-y-3 py-2">
                <span className="text-[9px] text-neon-lime uppercase tracking-widest font-bold font-sans block">
                  // FEATURE HIGHLIGHT
                </span>
                <h4 className="text-base font-serif italic text-white font-medium">
                  {tourSteps[tourStep].title}
                </h4>
                <p className="text-[#F5F2ED]/80 font-light leading-relaxed text-[11px] font-sans">
                  {tourSteps[tourStep].desc}
                </p>
              </div>

              <div className="p-3 bg-white/5 border border-white/5 rounded-none flex items-start gap-2.5">
                <Info className="w-4 h-4 text-electric-cyan shrink-0 mt-0.5" />
                <span className="text-[10px] text-white/50 leading-normal font-sans">
                  Notice the screen behind you has automatically switched to the <strong className="text-white font-mono">{tourSteps[tourStep].tab}</strong> tab to preview this feature!
                </span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button 
                  onClick={skipTour}
                  className="text-[10px] uppercase text-white/30 hover:text-white/60 font-bold"
                >
                  Exit Tour
                </button>
                <button 
                  onClick={nextTourStep}
                  className="px-5 py-2.5 bg-gradient-to-r from-neon-lime to-electric-cyan text-black text-[10px] uppercase font-extrabold tracking-widest hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-1 glow-lime"
                >
                  {tourStep < tourSteps.length - 1 ? 'Next Blueprint ➔' : 'Complete Tour ⭐'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
