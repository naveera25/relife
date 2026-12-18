import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { ArrowDown, ArrowRight, Compass, Layers, Leaf, Sparkles } from "lucide-react";
import { HERO_IMAGE } from "../data/projects";
import { primaryButtonMotion, subtleButtonMotion } from "../motion/buttonMotion";

interface HeroSectionProps {
  onTransformClick: () => void;
  onExploreClick: () => void;
  onScrollDownClick: () => void;
}

const HERO_STAGES = [
  {
    id: "studio",
    label: "Studio Overview",
    pair: "Everyday Objects Reimagined",
    image: HERO_IMAGE,
    alt: "Everyday discarded plastic bottle, denim, and amber glass jar arranged alongside their elevated upcycled planter, patchwork tote, and brass lamp counterparts",
  },
  {
    id: "planter",
    label: "Bottle → Planter",
    pair: "1.5L PET Bottle → Fluted Self-Watering Planter",
    image: "/src/assets/images/project_planter_after_1797409699081.jpg",
    alt: "Fluted sage-green geometric indoor planter upcycled from translucent plastic bottles",
  },
  {
    id: "tote",
    label: "Denim → Tote",
    pair: "Worn Jeans → Architectural Market Tote",
    image: "/src/assets/images/project_tote_after_1797409695066.jpg",
    alt: "Structured minimalist patchwork tote bag crafted from upcycled vintage indigo denim",
  },
  {
    id: "lamp",
    label: "Glass → Lamp",
    pair: "Amber Jar → Brass Filament Table Lamp",
    image: "/src/assets/images/project_lamp_after_1797409696855.jpg",
    alt: "Decorative table lamp upcycled from a ribbed amber glass jar with brushed brass hardware",
  },
];

const MANIFESTO_ITEMS = [
  "Don't Throw It. Transform It.",
  "PET Bottle → Fluted Planter",
  "Worn Denim → Patchwork Tote",
  "Ribbed Glass Jar → Filament Lamp",
  "Shipping Carton → Studio Organizer",
  "Salvaged Crate → Side Table",
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onTransformClick,
  onExploreClick,
  onScrollDownClick,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 140, damping: 22 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);
  const floatOffsetX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);
  const floatOffsetY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springConfig);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const stageParallaxY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  useEffect(() => {
    if (stagePaused) return;
    const timer = setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % HERO_STAGES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [stagePaused]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleStageMouseLeave = () => {
    setStagePaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeStage = HERO_STAGES[activeStageIdx];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen bg-[#092820] bg-studio-grain text-white pt-26 pb-0 overflow-hidden flex flex-col justify-between"
    >
      {/* Animated Organic Shapes + Parallax Backdrop */}
      <motion.div
        style={{ y: bgParallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.svg
          viewBox="0 0 800 800"
          className="absolute -top-36 -right-40 w-[760px] h-[760px] opacity-35"
        >
          <motion.path
            fill="url(#heroOrganicGrad)"
            animate={{
              d: [
                "M436,120C556,118,672,208,688,332C704,456,620,592,494,648C368,704,200,680,126,568C52,456,72,256,168,166C264,76,316,122,436,120Z",
                "M462,108C592,148,684,264,672,390C660,516,544,652,404,672C264,692,100,596,92,452C84,308,232,116,354,96C396,90,420,96,462,108Z",
                "M436,120C556,118,672,208,688,332C704,456,620,592,494,648C368,704,200,680,126,568C52,456,72,256,168,166C264,76,316,122,436,120Z",
              ],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <radialGradient id="heroOrganicGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C6F36B" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#123B2F" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#092820" stopOpacity="0" />
            </radialGradient>
          </defs>
        </motion.svg>

        <motion.svg
          viewBox="0 0 600 600"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-56 -left-44 w-[580px] h-[580px] opacity-20"
          fill="none"
        >
          <path
            d="M300,60 C430,60 540,160 530,295 C520,430 410,545 275,535 C140,525 55,405 65,270 C75,135 170,60 300,60 Z"
            stroke="#C6F36B"
            strokeWidth="1.2"
            strokeDasharray="8 10"
          />
          <path
            d="M300,115 C395,115 480,190 472,290 C464,390 385,480 285,472 C185,464 115,380 122,280 C129,180 205,115 300,115 Z"
            stroke="#DCE8D7"
            strokeWidth="1"
          />
        </motion.svg>
      </motion.div>

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full flex-1 flex items-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Editorial Typography Column */}
          <motion.div
            style={{ y: copyParallaxY }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#C6F36B] mb-5"
            >
              Don&apos;t Throw It. Transform It.
            </motion.p>

            {/* Kinetic Masked Headline */}
            <h1 className="font-display font-bold tracking-[-0.03em] text-white leading-[1.02] text-[clamp(2.65rem,4.9vw,4.35rem)] [text-wrap:balance]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  One Waste.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  <span className="relative inline-block text-[#C6F36B]">
                    Endless
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 14"
                      fill="none"
                      className="absolute -bottom-1.5 left-0 w-full h-3"
                    >
                      <motion.path
                        d="M3 10C58 3 145 2 217 9"
                        stroke="#C6F36B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                  </span>{" "}
                  Possibilities.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg text-[#DCE8D7]/90 leading-relaxed max-w-md"
            >
              Give forgotten objects a second life. Let AI turn everyday waste into
              extraordinary creations.
            </motion.p>

            {/* Primary & Secondary CTAs with tactile spring + sheen animations */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.button
                {...primaryButtonMotion}
                type="button"
                onClick={onTransformClick}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#C6F36B] text-[#092820] font-semibold text-sm hover:bg-[#d3f788] hover:shadow-[0_12px_32px_rgba(198,243,107,0.3)] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none"
                />
                <span className="relative z-10">Transform My Waste</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                {...subtleButtonMotion}
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center gap-2.5 px-6 py-4 rounded-xl border border-white/20 text-white font-medium text-sm hover:bg-white/10 hover:border-white/40 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6F36B]"
              >
                <Compass className="w-4 h-4 text-[#C6F36B] transition-transform duration-300 group-hover:rotate-45" />
                <span>Explore Ideas</span>
              </motion.button>
            </motion.div>

            {/* Clean unboxed editorial cues */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-11 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#DCE8D7]/75"
            >
              <span>AI Vision Recognition</span>
              <span aria-hidden="true">·</span>
              <span>Custom DIY Blueprints</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Assistant</span>
            </motion.div>
          </motion.div>

          {/* Right Interactive 3D Object Transformation Stage */}
          <motion.div
            style={{ y: stageParallaxY }}
            className="lg:col-span-7 perspective-1200"
          >
            <motion.div
              onMouseMove={handleStageMouseMove}
              onMouseEnter={() => setStagePaused(true)}
              onMouseLeave={handleStageMouseLeave}
              style={{ rotateX, rotateY }}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="preserve-3d relative rounded-3xl border border-white/15 bg-[#123B2F] shadow-[0_32px_80px_rgba(0,0,0,0.45)] overflow-visible"
            >
              {/* Main 3D Image Viewport */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden bg-[#092820]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, scale: 1.06, rotateY: -6 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.96, rotateY: 6 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    {!imgFailed[activeStage.id] ? (
                      <img
                        src={activeStage.image}
                        alt={activeStage.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgFailed((prev) => ({
                            ...prev,
                            [activeStage.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#123B2F] to-[#092820] text-center">
                        <Leaf className="w-12 h-12 text-[#C6F36B] mb-3" />
                        <p className="font-display text-xl font-bold text-white">
                          {activeStage.pair}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092820]/90 via-[#092820]/15 to-transparent"
                />

                {/* Stage Morph Switcher Dock inside bottom of frame */}
                <div className="absolute bottom-4 inset-x-4 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#C6F36B]">
                      3D Object Transformation
                    </p>
                    <p className="font-display text-base sm:text-lg font-bold text-white mt-0.5">
                      {activeStage.pair}
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Preview 3D Object Transformations"
                    className="flex flex-wrap items-center gap-1.5 bg-[#092820]/80 backdrop-blur-md p-1.5 rounded-xl border border-white/15"
                  >
                    {HERO_STAGES.map((stage, idx) => {
                      const active = idx === activeStageIdx;
                      return (
                        <motion.button
                          {...subtleButtonMotion}
                          key={stage.id}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => setActiveStageIdx(idx)}
                          className={`relative px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? "text-[#092820]"
                              : "text-[#DCE8D7] hover:text-white hover:bg-white/10"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-stage-pill"
                              transition={{ type: "spring", stiffness: 380, damping: 28 }}
                              className="absolute inset-0 rounded-lg bg-[#C6F36B]"
                            />
                          )}
                          <span className="relative z-10">{stage.label}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3D Depth Floating Labels */}
              <motion.div
                style={{ x: floatOffsetX, y: floatOffsetY }}
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 left-6 z-30 flex items-center gap-2 px-4 py-2 rounded-xl bg-[#092820]/90 backdrop-blur-xl border border-white/20 text-xs font-semibold text-white shadow-xl pointer-events-none"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C6F36B]" />
                <span>AI Powered</span>
              </motion.div>

              <motion.div
                style={{ x: floatOffsetX, y: floatOffsetY }}
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5.2, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute top-8 -right-4 z-30 items-center gap-2 px-4 py-2 rounded-xl bg-[#092820]/90 backdrop-blur-xl border border-white/20 text-xs font-semibold text-white shadow-xl pointer-events-none"
              >
                <Layers className="w-3.5 h-3.5 text-[#C6F36B]" />
                <span>Creative Reuse</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.8, delay: 1.1, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -bottom-4 left-8 z-30 items-center gap-2 px-4 py-2 rounded-xl bg-[#123B2F]/95 backdrop-blur-xl border border-[#C6F36B]/40 text-xs font-semibold text-[#C6F36B] shadow-xl pointer-events-none"
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>Better Tomorrow</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Kinetic Manifesto Ticker + Scroll Prompt */}
      <div className="relative z-10 mt-8 border-t border-white/10 bg-[#092820]/80">
        <div className="overflow-hidden py-4 flex">
          <div className="flex shrink-0 items-center gap-10 pr-10 animate-marquee whitespace-nowrap">
            {[...MANIFESTO_ITEMS, ...MANIFESTO_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-10 font-display text-sm font-medium text-[#DCE8D7]/85"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#C6F36B]">
                  ✦
                </span>
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-10 pr-10 animate-marquee whitespace-nowrap"
          >
            {[...MANIFESTO_ITEMS, ...MANIFESTO_ITEMS].map((item, idx) => (
              <span
                key={`dup-${idx}`}
                className="inline-flex items-center gap-10 font-display text-sm font-medium text-[#DCE8D7]/85"
              >
                <span>{item}</span>
                <span className="text-[#C6F36B]">✦</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-center pb-3">
          <motion.button
            {...subtleButtonMotion}
            type="button"
            onClick={onScrollDownClick}
            aria-label="Scroll to ReLife AI Experiences"
            className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#DCE8D7]/60 hover:text-[#C6F36B] transition-colors cursor-pointer"
          >
            <span>Explore ReLife AI</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
