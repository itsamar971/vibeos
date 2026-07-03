import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Search, 
  Sparkles, 
  CheckSquare, 
  Layers
} from 'lucide-react';

interface TutorialChapter {
  id: number;
  title: string;
  startTime: number; // in seconds
  endTime: number; // in seconds
  subtitle: string;
  icon: React.ReactNode;
  accentColor: string;
}

interface StartupProfile {
  name: string;
  description: string;
  industry: string;
}

interface IntroVideoTutorialProps {
  startup: StartupProfile;
}

const GeminiLogo = ({ className = "w-4 h-4" }) => (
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

const VibeChapterLogo = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 2L22 12L12 22L2 12L12 2Z" stroke="#CCFF00" strokeWidth="2" strokeLinejoin="round" />
    <path d="M9 15L12 8L15 15M10.5 13H13.5" stroke="#CCFF00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SonarSearchLogo = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="11" cy="11" r="5" stroke="#CCFF00" strokeWidth="2" />
    <path d="M15 15L21 21" stroke="#CCFF00" strokeWidth="2" strokeLinecap="round" />
    <circle cx="11" cy="11" r="8" stroke="#CCFF00" strokeWidth="1" strokeDasharray="3 2" className="opacity-60" />
  </svg>
);

export const IntroVideoTutorial: React.FC<IntroVideoTutorialProps> = ({ startup }) => {
  // Walkthrough states
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(80);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);

  const duration = 80; // Total duration in seconds

  // Web Audio Context & Synthesizer refs for walkthrough audio feedback
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);
  const soundNodesRef = useRef<{
    ambientOsc1?: OscillatorNode;
    ambientOsc2?: OscillatorNode;
    ambientGain?: GainNode;
    radarInterval?: any;
    typingInterval?: any;
    copilotInterval?: any;
  }>({});

  const chapters: TutorialChapter[] = [
    {
      id: 1,
      title: "01. Introduction to Vibe OS",
      startTime: 0,
      endTime: 15,
      subtitle: `Welcome to Vibe OS, the elite offline-first developer engine tracking green credits for ${startup.name}. We audit corporate emissions and slay greenwashing in real-time.`,
      icon: <VibeChapterLogo className="w-3.5 h-3.5" />,
      accentColor: "border-neon-lime text-neon-lime text-glow-lime bg-neon-lime/5"
    },
    {
      id: 2,
      title: "02. High-Fidelity Audits",
      startTime: 15,
      endTime: 35,
      subtitle: "Execute high-fidelity AI audits on local carbon databases. View dimensional feasibility radars, demand breakdown stats, and unlock raw strategic growth plans.",
      icon: <GeminiLogo className="w-3.5 h-3.5" />,
      accentColor: "border-electric-cyan text-electric-cyan text-glow-cyan bg-electric-cyan/5"
    },
    {
      id: 3,
      title: "03. Real-time Roadmap Search",
      startTime: 35,
      endTime: 55,
      subtitle: "Stay organized. Use the newly implemented real-time Roadmap Search input above your milestone list to filter through weeks of startup roadmap tasks instantly.",
      icon: <SonarSearchLogo className="w-3.5 h-3.5" />,
      accentColor: "border-neon-lime text-neon-lime text-glow-lime bg-neon-lime/5"
    },
    {
      id: 4,
      title: "04. AI Copilot Strategy",
      startTime: 55,
      endTime: 80,
      subtitle: "Collaborate with the Vibe OS AI Copilot. Tap into pre-made prompt blueprints to map out fundraising, growth blueprints, or complete technical architectures.",
      icon: <GeminiLogo className="w-3.5 h-3.5" />,
      accentColor: "border-white text-white bg-white/5"
    }
  ];

  const cleanupActiveSounds = () => {
    const nodes = soundNodesRef.current;

    if (nodes.ambientOsc1) {
      try { nodes.ambientOsc1.stop(); } catch (e) {}
      nodes.ambientOsc1.disconnect();
      nodes.ambientOsc1 = undefined;
    }
    if (nodes.ambientOsc2) {
      try { nodes.ambientOsc2.stop(); } catch (e) {}
      nodes.ambientOsc2.disconnect();
      nodes.ambientOsc2 = undefined;
    }
    if (nodes.ambientGain) {
      nodes.ambientGain.disconnect();
      nodes.ambientGain = undefined;
    }
    if (nodes.radarInterval) {
      clearInterval(nodes.radarInterval);
      nodes.radarInterval = undefined;
    }
    if (nodes.typingInterval) {
      clearInterval(nodes.typingInterval);
      nodes.typingInterval = undefined;
    }
    if (nodes.copilotInterval) {
      clearInterval(nodes.copilotInterval);
      nodes.copilotInterval = undefined;
    }
  };

  const initAudio = () => {
    if (!audioCtxRef.current) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        const mainGain = ctx.createGain();

        // Safe volume clamp at 0.2
        const targetVolume = isMuted ? 0 : (volume / 100) * 0.2;
        mainGain.gain.setValueAtTime(targetVolume, ctx.currentTime);
        mainGain.connect(ctx.destination);

        audioCtxRef.current = ctx;
        mainGainRef.current = mainGain;
      } catch (err) {
        console.error("Web Audio API is not supported in this browser:", err);
      }
    }

    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
  };

  // Adjust volume dynamically
  useEffect(() => {
    if (mainGainRef.current && audioCtxRef.current) {
      const targetVolume = isMuted ? 0 : (volume / 100) * 0.2;
      mainGainRef.current.gain.linearRampToValueAtTime(targetVolume, audioCtxRef.current.currentTime + 0.1);
    }
  }, [volume, isMuted]);

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      cleanupActiveSounds();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Effect to manage simulation playback timer
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 1;
          if (next >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return next;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  // Sync active chapter index based on currentTime
  useEffect(() => {
    const activeIdx = chapters.findIndex(
      (chapter) => currentTime >= chapter.startTime && currentTime < chapter.endTime
    );
    if (activeIdx !== -1 && activeIdx !== activeChapterIndex) {
      setActiveChapterIndex(activeIdx);
    }
  }, [currentTime, activeChapterIndex]);

  // Playback effect for dynamic synthesize loops
  useEffect(() => {
    if (!isPlaying) {
      cleanupActiveSounds();
      return;
    }

    // Proactively initialize and resume audio if isPlaying is true
    initAudio();

    const ctx = audioCtxRef.current;
    const mainGain = mainGainRef.current;
    if (!ctx || !mainGain) return;

    cleanupActiveSounds();

    try {
      if (activeChapterIndex === 0) {
        // --- Chapter 01: Warm, low-passed ambient drone ---
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(110, ctx.currentTime); // A2

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(165, ctx.currentTime); // E3 (fifth)

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(300, ctx.currentTime);

        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2.0);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(mainGain);

        osc1.start();
        osc2.start();

        soundNodesRef.current.ambientOsc1 = osc1;
        soundNodesRef.current.ambientOsc2 = osc2;
        soundNodesRef.current.ambientGain = gain;

      } else if (activeChapterIndex === 1) {
        // --- Chapter 02: Radar ping (sonar sweep) ---
        const triggerRadarPing = () => {
          if (!audioCtxRef.current || !mainGainRef.current) return;
          const cTime = audioCtxRef.current.currentTime;

          const osc = audioCtxRef.current.createOscillator();
          const gain = audioCtxRef.current.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(700, cTime);
          osc.frequency.exponentialRampToValueAtTime(150, cTime + 1.0);

          gain.gain.setValueAtTime(0.25, cTime);
          gain.gain.exponentialRampToValueAtTime(0.001, cTime + 1.2);

          osc.connect(gain);
          gain.connect(mainGainRef.current);

          osc.start(cTime);
          osc.stop(cTime + 1.3);
        };

        triggerRadarPing();
        soundNodesRef.current.radarInterval = setInterval(triggerRadarPing, 2200);

      } else if (activeChapterIndex === 2) {
        // --- Chapter 03: Mechanical/digital typing clicks ---
        const triggerTypeClick = () => {
          if (!audioCtxRef.current || !mainGainRef.current) return;
          const cTime = audioCtxRef.current.currentTime;

          const osc = audioCtxRef.current.createOscillator();
          const gain = audioCtxRef.current.createGain();

          osc.type = 'triangle';
          const randomFreq = 900 + Math.random() * 400;
          osc.frequency.setValueAtTime(randomFreq, cTime);

          gain.gain.setValueAtTime(0.06, cTime);
          gain.gain.exponentialRampToValueAtTime(0.001, cTime + 0.04);

          osc.connect(gain);
          gain.connect(mainGainRef.current);

          osc.start(cTime);
          osc.stop(cTime + 0.05);
        };

        soundNodesRef.current.typingInterval = setInterval(() => {
          const activeSecs = currentTime - 35;
          if (activeSecs >= 0 && activeSecs < 12 && Math.random() > 0.3) {
            triggerTypeClick();
          }
        }, 220);

      } else if (activeChapterIndex === 3) {
        // --- Chapter 04: AI Copilot pentatonic sparkling chime ---
        const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
        const triggerSparkle = () => {
          if (!audioCtxRef.current || !mainGainRef.current) return;
          const cTime = audioCtxRef.current.currentTime;

          const osc = audioCtxRef.current.createOscillator();
          const gain = audioCtxRef.current.createGain();

          osc.type = 'sine';
          const note = scale[Math.floor(Math.random() * scale.length)];
          osc.frequency.setValueAtTime(note, cTime);

          gain.gain.setValueAtTime(0.12, cTime);
          gain.gain.exponentialRampToValueAtTime(0.001, cTime + 1.6);

          osc.connect(gain);
          gain.connect(mainGainRef.current);

          osc.start(cTime);
          osc.stop(cTime + 1.8);
        };

        triggerSparkle();
        soundNodesRef.current.copilotInterval = setInterval(triggerSparkle, 1600);
      }
    } catch (e) {
      console.warn("Could not play sound: ", e);
    }

    return () => {
      cleanupActiveSounds();
    };
  }, [isPlaying, activeChapterIndex]);

  const handleTogglePlay = () => {
    initAudio();
    setIsPlaying(!isPlaying);
  };

  // Jump directly to a specific chapter
  const jumpToChapter = (idx: number) => {
    initAudio();
    const chapter = chapters[idx];
    setCurrentTime(chapter.startTime);
    setActiveChapterIndex(idx);
    setIsPlaying(true);
  };

  // Helper to format timestamps (MM:SS)
  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const activeChapter = chapters[activeChapterIndex];

  // Render Walkthrough Simulated Screens
  const renderSimulatedScreen = () => {
    switch (activeChapterIndex) {
      case 0: // Intro
        return (
          <div className="flex flex-col justify-between h-full p-4 font-mono select-none">
            <div className="flex justify-between items-center text-[8px] text-white/30">
              <span>SYS_KERNEL: v2.1-SECURE</span>
              <span className="animate-pulse flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-neon-lime rounded-full"></span> LIVE STREAMING
              </span>
            </div>
            
            <div className="flex flex-col items-center justify-center my-auto text-center space-y-3">
              <div className="relative p-4 border border-neon-lime/20 bg-neon-lime/5 rounded-none glow-lime max-w-xs">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-neon-lime"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-neon-lime"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-neon-lime"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-neon-lime"></div>
                <h3 className="text-sm font-bold text-neon-lime uppercase tracking-widest text-glow-lime font-sans">
                  {startup.name} Walkthrough
                </h3>
                <p className="text-[9px] text-white/50 mt-1 uppercase tracking-wider">
                  No-Cap Climate Ledger Engine
                </p>
              </div>

              <div className="space-y-1 w-full max-w-sm">
                <div className="flex justify-between text-[8px] text-white/40">
                  <span>MEM_BLOCKS</span>
                  <span>100% LOCAL</span>
                </div>
                <div className="w-full bg-white/10 h-1 relative overflow-hidden">
                  <div className="bg-neon-lime h-full transition-all duration-300" style={{ width: `${(currentTime / 15) * 100}%` }}></div>
                </div>
              </div>
            </div>

            <div className="space-y-1 text-[8px] text-white/40">
              <div className="flex justify-between border-t border-white/5 pt-2">
                <span>FOUNDER_EMAIL:</span>
                <span className="text-[#CCFF00]">saahil@vibeos.co</span>
              </div>
              <div className="flex justify-between">
                <span>CURRENT_VIBE_SCORE:</span>
                <span className="text-white">1,850 PTS</span>
              </div>
            </div>
          </div>
        );

      case 1: // Audits
        return (
          <div className="flex flex-col justify-between h-full p-4 font-mono select-none">
            <div className="flex justify-between items-center text-[8px] text-white/30">
              <span>MODULE: AI_AUDITOR_RADAR</span>
              <span className="text-[#00FFCC] tracking-wider font-bold">FEASIBILITY COMPASS</span>
            </div>

            <div className="grid grid-cols-2 gap-4 my-auto items-center">
              <div className="h-32 border border-white/5 flex items-center justify-center relative bg-black/40 overflow-hidden">
                <div className="absolute w-24 h-24 border border-[#00FFCC]/20 rounded-full animate-ping"></div>
                <div className="absolute w-16 h-16 border border-[#00FFCC]/40 rounded-full"></div>
                <div className="absolute w-8 h-8 border border-[#00FFCC]/60 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 w-16 h-0.5 bg-gradient-to-r from-[#00FFCC]/80 to-transparent transform origin-left animate-[spin_4s_linear_infinite]"></div>
                
                <span className="absolute top-2 left-2 text-[8px] text-white bg-black/80 border border-white/10 px-1">DEMAND: 92</span>
                <span className="absolute bottom-2 right-2 text-[8px] text-[#00FFCC] bg-black/80 border border-[#00FFCC]/20 px-1">SCALABILITY: 85</span>
              </div>

              <div className="space-y-1.5 text-[8px]">
                <div className="p-1.5 border border-white/10 bg-white/5">
                  <div className="flex justify-between text-white/50">
                    <span>DEMAND SCORES</span>
                    <span className="text-[#00FFCC]">92%</span>
                  </div>
                  <div className="w-full bg-white/5 h-0.5 mt-1">
                    <div className="bg-[#00FFCC] h-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <div className="p-1.5 border border-white/10 bg-white/5">
                  <div className="flex justify-between text-white/50">
                    <span>COMPETITOR MOATS</span>
                    <span className="text-white">88%</span>
                  </div>
                  <div className="w-full bg-white/5 h-0.5 mt-1">
                    <div className="bg-white h-full" style={{ width: '88%' }}></div>
                  </div>
                </div>
                <div className="p-1.5 border border-white/10 bg-white/5">
                  <div className="flex justify-between text-white/50">
                    <span>REVENUE STREAM</span>
                    <span className="text-[#CCFF00]">94%</span>
                  </div>
                  <div className="w-full bg-white/5 h-0.5 mt-1">
                    <div className="bg-[#CCFF00] h-full" style={{ width: '94%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[8px] text-white/30 border-t border-white/5 pt-2 flex justify-between">
              <span>AUDIT STATUS: SEC_COMPLIANT</span>
              <span className="text-emerald-400 font-bold">+150 VIBE SECURED</span>
            </div>
          </div>
        );

      case 2: // Roadmap
        const textToType = "PostgreSQL";
        const totalChars = textToType.length;
        const currentStageSecs = currentTime - 35; 
        const charsToShow = Math.min(totalChars, Math.floor(currentStageSecs * 0.8));
        const typedQuery = textToType.substring(0, charsToShow);

        return (
          <div className="flex flex-col justify-between h-full p-4 font-mono select-none">
            <div className="flex justify-between items-center text-[8px] text-white/30">
              <span>MODULE: ROADMAP_INDEX_SEARCH</span>
              <span className="text-[#CCFF00] font-bold">REAL-TIME FILTER</span>
            </div>

            <div className="space-y-3 my-auto">
              <div className="border border-[#CCFF00]/40 bg-[#0B0C0E] p-2 flex items-center gap-2 glow-lime">
                <Search className="w-3 h-3 text-[#CCFF00]" />
                <span className="text-[10px] text-white">
                  {typedQuery}
                  <span className="animate-pulse font-bold text-[#CCFF00]">|</span>
                </span>
                <span className="text-[7px] text-white/30 ml-auto">// Typing...</span>
              </div>

              <div className="space-y-1">
                <div className="p-2 border border-[#CCFF00]/20 bg-[#CCFF00]/5 text-[9px] flex items-start gap-2 justify-between">
                  <div className="flex items-start gap-1.5">
                    <span className="text-[#CCFF00] font-bold">[MATCH]</span>
                    <div>
                      <p className="text-white font-bold text-[9px]">Set up PostgreSQL database with Drizzle ORM</p>
                      <p className="text-white/40 text-[8px]">Week 2 • Backend Architecture</p>
                    </div>
                  </div>
                  <span className="text-[#CCFF00] font-bold text-[8px]">WEEK 2</span>
                </div>

                <div className="p-2 border border-white/5 bg-black/40 text-[9px] opacity-25 flex items-start gap-2 justify-between">
                  <div className="flex items-start gap-1.5">
                    <span>[OMIT]</span>
                    <div>
                      <p className="text-white/60">Generate pitch deck outlining customer validation results</p>
                      <p className="text-white/30 text-[8px]">Week 1 • Business Model</p>
                    </div>
                  </div>
                  <span className="text-white/30 text-[8px]">WEEK 1</span>
                </div>
              </div>
            </div>

            <div className="text-[8px] text-white/30 border-t border-white/5 pt-2 flex justify-between">
              <span>FILTER SUMMARY: 1 / 14 TASKS MATCHED</span>
              <span className="text-white/50">PRESS ESC TO RESET</span>
            </div>
          </div>
        );

      case 3: // AI Copilot
        return (
          <div className="flex flex-col justify-between h-full p-4 font-mono select-none">
            <div className="flex justify-between items-center text-[8px] text-white/30">
              <span>MODULE: COPILOT_CO_WRITER</span>
              <span className="text-white tracking-wider animate-pulse flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span> AGENT ACTIVE
              </span>
            </div>

            <div className="space-y-3 my-auto max-w-sm mx-auto w-full">
              <div className="bg-[#121212] border border-white/10 p-2.5 space-y-2">
                <div className="flex justify-between items-center border-b border-white/5 pb-1 text-[7px] text-white/40">
                  <span>USER: SAAHIL_SHAHEED</span>
                  <span>11:07 AM</span>
                </div>
                <p className="text-[8px] text-white/80 italic">"Write a Seed Pitch Deck outline for our startup..."</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-2.5 space-y-1.5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent blur-xl"></div>
                <div className="flex justify-between items-center border-b border-white/5 pb-1 text-[7px] text-white/50">
                  <span className="font-bold flex items-center gap-1 text-white">
                    <GeminiLogo className="w-2.5 h-2.5" /> v_OS COPILOT
                  </span>
                  <span className="text-white/40">v1.3-LIVE</span>
                </div>
                <div className="space-y-1 text-[8px] text-white/90">
                  <p className="text-[#CCFF00] font-bold">Slide 1: The Core Mission (Vibe Score)</p>
                  <p className="text-white/60 font-sans line-clamp-2">"How corporate greenwashing creates massive risks, and how automated offset allocation API audits corporate emissions in real-time."</p>
                </div>
              </div>
            </div>

            <div className="text-[8px] text-white/30 border-t border-white/5 pt-2 flex justify-between">
              <span>STRATEGY STATE: SEED_BLUEPRINT_GENERATED</span>
              <span className="text-[#CCFF00] font-bold">+200 VIBE</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-[#0b0c0e] border border-white/10 rounded-none overflow-hidden relative group" id="intro-video-tutorial-container">
      {/* Background Gradient Accents */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-neon-lime/10 to-transparent blur-3xl pointer-events-none"></div>
      
      <div className="p-8 md:p-10 space-y-8">
        {/* Header section with segments indicator */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-[9px] uppercase tracking-[0.2em] text-neon-lime font-mono font-bold block">
              // WORKSPACE EDUCATION SUITE
            </span>
            
            <h2 className="text-lg md:text-xl font-serif italic text-white mt-1">
              System Walkthrough Interactive Tutorial
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {chapters.map((chap, idx) => (
              <button
                key={chap.id}
                onClick={() => jumpToChapter(idx)}
                className={`px-2.5 py-1 text-[8px] uppercase tracking-wider font-mono font-semibold transition-all cursor-pointer border ${
                  activeChapterIndex === idx
                    ? chap.accentColor + " border-current"
                    : "border-white/5 hover:border-white/20 text-white/40 hover:text-white/70"
                }`}
                title={`Jump to ${chap.title}`}
              >
                {chap.id}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Walkthrough Mode */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Block: Simulated High-Fidelity Video Screen */}
          <div className="lg:col-span-8 flex flex-col justify-between border border-white/10 bg-[#060709] relative h-64 md:h-72 glow-vibe">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none z-10 opacity-40"></div>
            
            <div className="flex-1 relative overflow-hidden">
              {renderSimulatedScreen()}
            </div>

            {/* Video Subtitles Banner */}
            <div className="bg-black/95 border-t border-white/10 px-4 py-3 min-h-[50px] flex items-center justify-center text-center relative z-20">
              <p className="text-[9px] md:text-[10px] leading-relaxed text-white/90 max-w-xl font-sans tracking-wide font-normal">
                {activeChapter.subtitle}
              </p>
            </div>
          </div>

          {/* Right Block: Navigation & Chapter Information Column */}
          <div className="lg:col-span-4 flex flex-col justify-between border border-white/10 bg-black/40 p-6 space-y-6 font-mono text-[10px]">
            <div className="space-y-3">
              <span className="text-[8px] uppercase tracking-widest text-white/40 block">// VIDEO_INDEX_CHAPTERS</span>
              
              <div className="space-y-2">
                {chapters.map((chap, idx) => {
                  const isActive = activeChapterIndex === idx;
                  return (
                    <div
                      key={chap.id}
                      onClick={() => jumpToChapter(idx)}
                      className={`p-2.5 border transition-all cursor-pointer flex items-center justify-between group ${
                        isActive
                          ? 'border-[#CCFF00] bg-[#CCFF00]/5'
                          : 'border-white/5 bg-black/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`p-1 border ${isActive ? 'border-[#CCFF00] text-[#CCFF00] glow-lime' : 'border-white/10 text-white/40'}`}>
                          {chap.icon}
                        </span>
                        <div>
                          <p className={`font-bold ${isActive ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>
                            {chap.title}
                          </p>
                          <p className="text-[8px] text-white/30">
                            {formatTime(chap.startTime)} - {formatTime(chap.endTime)}
                          </p>
                        </div>
                      </div>
                      <span className={`text-[8px] uppercase font-bold tracking-widest transition-opacity ${isActive ? 'text-[#CCFF00]' : 'text-white/20 group-hover:text-white/40'}`}>
                        {isActive ? 'Active' : 'Jump'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5 border-t border-white/5 pt-3">
              <div className="flex justify-between text-[8px]">
                <span className="text-white/30">RESOLUTION:</span>
                <span className="text-white">1080p HI-FI WALKTHROUGH</span>
              </div>
              <div className="flex justify-between text-[8px]">
                <span className="text-white/30">CURRENT SEGMENT:</span>
                <span className="text-[#CCFF00] font-bold">{activeChapter.title.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Video Control Deck Bar */}
        <div className="border border-white/10 bg-black/60 p-6 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[10px]">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button
              onClick={handleTogglePlay}
              className={`p-2 rounded-none border transition-all hover:scale-[1.05] active:scale-[0.95] cursor-pointer flex items-center justify-center ${
                isPlaying
                  ? 'border-neon-lime text-neon-lime glow-lime bg-neon-lime/15'
                  : 'border-white/20 text-[#F5F2ED] hover:border-white/40'
              }`}
              title={isPlaying ? "Pause walkthrough" : "Play walkthrough"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            <div className="flex items-center gap-1.5 text-[9px] text-[#F5F2ED]/60 select-none">
              <span className="font-bold text-white">{formatTime(currentTime)}</span>
              <span>/</span>
              <span>{formatTime(duration)}</span>
            </div>

            <span className="hidden sm:inline-block text-[8px] px-2 py-0.5 border border-[#CCFF00]/20 text-[#CCFF00] bg-[#CCFF00]/5 uppercase font-bold tracking-wider">
              {activeChapter.title}
            </span>
          </div>

          <div className="flex-1 w-full mx-2 flex items-center gap-2">
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={(e) => {
                initAudio();
                setCurrentTime(parseInt(e.target.value));
                setIsPlaying(true);
              }}
              className="w-full h-1 bg-white/10 accent-[#CCFF00] rounded-none cursor-pointer focus:outline-none"
              style={{
                background: `linear-gradient(to right, #CCFF00 0%, #CCFF00 ${(currentTime / duration) * 100}%, rgba(255,255,255,0.1) ${(currentTime / duration) * 100}%, rgba(255,255,255,0.1) 100%)`
              }}
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={() => {
                initAudio();
                setIsMuted(!isMuted);
              }}
              className="p-1.5 text-white/60 hover:text-white transition-colors cursor-pointer"
              title={isMuted ? "Unmute audio" : "Mute audio"}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                initAudio();
                setVolume(parseInt(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="w-16 h-0.5 bg-white/20 accent-[#00FFCC] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
