import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  Database,
  Gamepad2,
  Globe,
  Cpu,
  Play,
  CheckCircle2,
  GitBranch,
} from 'lucide-react';

interface LogicProject {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  gradientOverlay: string;
  points: string[];
  stack: string[];
  accent: 'black' | 'white' | 'yellow';
  icon: React.ReactNode;
  steps: { title: string; detail: string }[];
}

const PROJECTS: LogicProject[] = [
  {
    id: 'flappy',
    tag: 'PYTHON • GAME PHYSICS',
    title: 'Flappy Bird Engine',
    subtitle: '60 FPS Loop & Custom Collision Logic',
    imageUrl:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
    gradientOverlay:
      'bg-gradient-to-t from-black via-black/80 to-black/30',
    points: [
      'Gravity & upward velocity math per frame',
      'AABB bounding-box pipe & ground collision',
      'Finite state machine (Start, Play, Game Over)',
    ],
    stack: ['Python', 'Pygame', 'OOP'],
    accent: 'black',
    icon: <Gamepad2 className="w-5 h-5 text-[#FACC15]" />,
    steps: [
      { title: 'Jump Input', detail: 'Spacebar applies -9.5px upward velocity' },
      { title: 'Gravity Tick', detail: '+0.55px acceleration pulls player down' },
      { title: 'Hitbox Check', detail: 'Rect overlap test with pipes & floor' },
      { title: 'Score Trigger', detail: 'Passing pipe midpoint increments score' },
    ],
  },
  {
    id: 'sql',
    tag: 'MYSQL • DATABASE DESIGN',
    title: 'Hospital Management SQL',
    subtitle: '3NF Normalized Schema & ACID Transactions',
    imageUrl:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
    gradientOverlay:
      'bg-gradient-to-t from-white via-white/88 to-white/35',
    points: [
      'Relational tables for patients, doctors & wards',
      'Multi-table JOINs & foreign key constraints',
      'Conflict-free appointment & billing queries',
    ],
    stack: ['MySQL', '3NF Schema', 'JOINs'],
    accent: 'white',
    icon: <Database className="w-5 h-5 text-black" />,
    steps: [
      { title: 'Patient Intake', detail: 'Generates primary key & triage record' },
      { title: 'Slot Check', detail: 'Verifies doctor schedule & bed availability' },
      { title: 'ACID Commit', detail: 'Inserts appointment & updates ward status' },
      { title: 'Billing Query', detail: 'JOINs treatment & pharmacy records' },
    ],
  },
  {
    id: 'api',
    tag: 'TYPESCRIPT • REST API',
    title: 'API Integration Layer',
    subtitle: 'Type-Safe Async Data & State Sync',
    imageUrl:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    gradientOverlay:
      'bg-gradient-to-t from-white via-white/88 to-white/35',
    points: [
      'Axios interceptors for auth headers & retries',
      'Strict TypeScript response validation guards',
      'Debounced queries, caching & error fallbacks',
    ],
    stack: ['TypeScript', 'REST API', 'Axios'],
    accent: 'white',
    icon: <Globe className="w-5 h-5 text-black" />,
    steps: [
      { title: 'Request Guard', detail: 'Debounces input & attaches auth token' },
      { title: 'Async Fetch', detail: 'Handles timeout & retry logic cleanly' },
      { title: 'Type Parse', detail: 'Validates JSON payload with TypeScript' },
      { title: 'UI Sync', detail: 'Updates view or falls back to cached data' },
    ],
  },
  {
    id: 'dsa',
    tag: 'CORE LOGIC • DSA',
    title: 'Algorithmic Problem Solving',
    subtitle: 'Data Structures & Deterministic State Flow',
    imageUrl:
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1000&q=80',
    gradientOverlay:
      'bg-gradient-to-t from-[#FACC15] via-[#FACC15]/85 to-[#FACC15]/30',
    points: [
      'Singly & Doubly Linked List pointer traversal',
      'Matrix transformations & complexity analysis',
      'Role-based conditional routing & validation',
    ],
    stack: ['DSA', 'Big-O', 'Logic'],
    accent: 'yellow',
    icon: <Cpu className="w-5 h-5 text-black" />,
    steps: [
      { title: 'Edge Cases', detail: 'Checks null pointers & input boundaries' },
      { title: 'Structure', detail: 'Selects optimal list, map, or tree' },
      { title: 'Traversal', detail: 'Executes step-by-step state transitions' },
      { title: 'Verification', detail: 'Confirms optimal time & space complexity' },
    ],
  },
];

const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -75 },
  visible: (delayIndex: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 180,
      damping: 22,
      delay: delayIndex * 0.14,
    },
  }),
};

const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 75 },
  visible: (delayIndex: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 180,
      damping: 22,
      delay: delayIndex * 0.14,
    },
  }),
};

export default function Logic() {
  const [active, setActive] = useState<LogicProject>(PROJECTS[0]);
  const [stepIdx, setStepIdx] = useState<number>(3);

  const playTrace = (item: LogicProject) => {
    setActive(item);
    setStepIdx(0);
    item.steps.forEach((_, i) => {
      setTimeout(() => setStepIdx(i), i * 350);
    });
  };

  return (
    <div
      className="min-h-screen text-black font-mono overflow-x-hidden py-14 sm:py-20 px-4 sm:px-8"
      style={{
        backgroundColor: '#FAF9F6',
        backgroundImage: `
          linear-gradient(to right, rgba(0, 0, 0, 0.055) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 0, 0, 0.055) 1px, transparent 1px),
          radial-gradient(circle at 82% 48%, rgba(250, 204, 21, 0.14), transparent 45%)
        `,
        backgroundSize: '36px 36px, 36px 36px, 100% 100%',
      }}
    >
      <main className="max-w-5xl mx-auto space-y-12">
        {/* Top Title Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            animate="visible"
            custom={0}
            className="md:col-span-8 space-y-3"
          >
            <span className="inline-block bg-black text-[#FACC15] text-xs font-bold px-3 py-1 rounded-full">
              LOGIC &amp; SYSTEMS ARCHITECTURE
            </span>
            <h1 className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight leading-tight">
              Strong Logic Behind{' '}
              <span className="bg-[#FACC15] px-2 py-0.5 rounded-md border-2 border-black inline-block">
                Every Build
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed">
              From Python game physics and normalized MySQL hospital schemas to type-safe API
              pipelines—click any block below to trace its execution flow.
            </p>
          </motion.div>

          <motion.div
            variants={slideFromRight}
            initial="hidden"
            animate="visible"
            custom={0}
            className="md:col-span-4 bg-white border-2 border-black rounded-2xl p-5 shadow-[6px_6px_0px_#000]"
          >
            <span className="text-[11px] font-bold text-neutral-500 uppercase">
              ENGINEERING CORE
            </span>
            <p className="font-sans font-bold text-base sm:text-lg mt-1.5 leading-snug">
              Input → Deterministic Logic → Clean Output
            </p>
          </motion.div>
        </div>

        {/* 2x2 Embedded Blocks with Online Image + Controlled Gradient */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROJECTS.map((item, index) => {
            const isLeftColumn = index % 2 === 0;
            const rowNumber = Math.floor(index / 2) + 1;
            const isBlack = item.accent === 'black';
            const isYellow = item.accent === 'yellow';
            const isSelected = active.id === item.id;

            return (
              <motion.article
                key={item.id}
                variants={isLeftColumn ? slideFromLeft : slideFromRight}
                initial="hidden"
                animate="visible"
                custom={rowNumber}
                whileHover={{ y: -5, x: isLeftColumn ? -2 : 2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => playTrace(item)}
                className={`relative overflow-hidden rounded-2xl border-2 border-black p-6 sm:p-7 flex flex-col justify-between gap-5 cursor-pointer transition-shadow ${
                  isBlack
                    ? 'bg-black text-white shadow-[7px_7px_0px_#FACC15]'
                    : isYellow
                    ? 'bg-[#FACC15] text-black shadow-[7px_7px_0px_#000000]'
                    : 'bg-white text-black shadow-[7px_7px_0px_#000000]'
                } ${isSelected ? 'ring-4 ring-[#FACC15]/60' : ''}`}
              >
                {/* Online Image + Controlled Gradient */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
                />
                <div
                  className={`pointer-events-none absolute inset-0 ${item.gradientOverlay}`}
                />

                {/* Card Content Above Gradient */}
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center ${
                        isBlack
                          ? 'bg-neutral-900 border-[#FACC15]'
                          : 'bg-[#FACC15] border-black'
                      }`}
                    >
                      {item.icon}
                    </div>

                    <span
                      className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
                        isBlack
                          ? 'border-[#FACC15] text-[#FACC15] bg-neutral-900/95'
                          : isYellow
                          ? 'border-black bg-black text-[#FACC15]'
                          : 'border-black bg-white/95 text-black'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-sans font-extrabold text-xl sm:text-2xl">
                      {item.title}
                    </h2>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        isBlack ? 'text-[#FACC15]' : 'text-neutral-800'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-1">
                    {item.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs leading-relaxed">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isBlack ? 'text-[#FACC15]' : 'text-black'
                          }`}
                        />
                        <span
                          className={
                            isBlack
                              ? 'text-neutral-100 font-medium'
                              : 'text-neutral-900 font-medium'
                          }
                        >
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer: Tech Stack */}
                <div
                  className={`relative z-10 pt-4 border-t flex items-center justify-between gap-2 ${
                    isBlack ? 'border-neutral-700/80' : 'border-black/20'
                  }`}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${
                          isBlack
                            ? 'bg-neutral-900 text-white border-neutral-700'
                            : isYellow
                            ? 'bg-white text-black border-black'
                            : 'bg-white/95 text-black border-black'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span
                    className={`text-xs font-bold ${
                      isBlack ? 'text-[#FACC15]' : 'text-black underline'
                    }`}
                  >
                    Trace →
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Logic Execution Tracer */}
        <motion.section
          variants={slideFromLeft}
          initial="hidden"
          animate="visible"
          custom={3}
          className="bg-black text-white border-2 border-black rounded-2xl p-6 sm:p-7 shadow-[7px_7px_0px_#FACC15] space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#FACC15]" />
              <span className="text-xs sm:text-sm font-bold text-[#FACC15]">
                LIVE LOGIC FLOW: {active.title.toUpperCase()}
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => playTrace(active)}
              className="inline-flex items-center gap-1.5 bg-[#FACC15] text-black text-xs font-bold px-4 py-2 rounded-xl cursor-pointer hover:bg-yellow-300"
            >
              <Play className="w-3.5 h-3.5 fill-black" />
              Replay Flow
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {active.steps.map((step, idx) => {
              const lit = idx <= stepIdx;
              return (
                <motion.div
                  key={`${active.id}-${step.title}`}
                  animate={{
                    borderColor: lit ? '#FACC15' : '#262626',
                    backgroundColor: lit ? '#171717' : '#0a0a0a',
                  }}
                  transition={{ duration: 0.25 }}
                  className="border-2 rounded-xl p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span
                      className={`px-2 py-0.5 rounded ${
                        lit ? 'bg-[#FACC15] text-black' : 'bg-neutral-800 text-neutral-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    {lit && <span className="text-[#FACC15]">DONE</span>}
                  </div>
                  <h3 className="font-sans font-bold text-sm text-white">{step.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{step.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      </main>
    </div>
  );
}