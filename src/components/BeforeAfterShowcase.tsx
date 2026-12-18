import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MoveHorizontal, Sparkles } from "lucide-react";
import { BEFORE_AFTER_EXAMPLES } from "../data/projects";
import { BeforeAfterExample } from "../types";
import { primaryButtonMotion, subtleButtonMotion } from "../motion/buttonMotion";

interface BeforeAfterShowcaseProps {
  onOpenProjectById: (projectId: string) => void;
}

const HOW_IT_WORKS_STEPS = [
  {
    num: "01.",
    title: "Capture Any Discarded Item",
    desc: "Snap or drop a photo of a plastic bottle, worn garment, glass jar, or shipping box sitting around your home.",
  },
  {
    num: "02.",
    title: "AI Material & Shape Analysis",
    desc: "Gemini Vision identifies material composition, structural lines, and realistic DIY safety constraints in seconds.",
  },
  {
    num: "03.",
    title: "Build With Guided Blueprints",
    desc: "Follow tailored step-by-step instructions, check off progress as you craft, and track estimated waste avoided.",
  },
];

const SpotlightCard: React.FC<{
  step: { num: string; title: string; desc: string };
  idx: number;
}> = ({ step, idx }) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative p-7 sm:p-8 rounded-3xl bg-[#123B2F]/75 border border-white/10 overflow-hidden transition-colors hover:border-[#C6F36B]/35"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(198,243,107,0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <span className="font-mono text-sm font-semibold text-[#C6F36B] tabular-nums">
          {step.num}
        </span>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-4 tracking-tight">
          {step.title}
        </h2>
        <p className="text-sm text-[#DCE8D7]/80 mt-3 leading-relaxed">
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
};

const BeforeBlueprintVisual: React.FC<{ example: BeforeAfterExample }> = ({ example }) => {
  return (
    <div className="w-full h-full bg-[#092820] text-white relative flex flex-col justify-between p-6 sm:p-8 select-none overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(220,232,215,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,232,215,0.22) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-xs text-[#DCE8D7]/80">
        <span className="font-mono uppercase tracking-wider text-[#C6F36B]">
          Before · Raw Object
        </span>
        <span className="font-mono tabular-nums">{example.beforeWeight}</span>
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center my-4">
        {example.beforeKey === "bottle" && (
          <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-56 sm:h-56" fill="none">
            <rect x="92" y="20" width="36" height="16" rx="3" stroke="#C6F36B" strokeWidth="2" />
            <path
              d="M96 36V50L74 74V186C74 193.732 80.268 200 88 200H132C139.732 200 146 193.732 146 186V74L124 50V36"
              stroke="#DCE8D7"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M74 96H146M74 116H146M74 136H146M74 156H146" stroke="#DCE8D7" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M62 128H158" stroke="#C6F36B" strokeWidth="1.6" strokeDasharray="6 4" />
            <text x="162" y="132" fill="#C6F36B" fontSize="10" fontFamily="monospace">
              CUT LINE
            </text>
          </svg>
        )}

        {example.beforeKey === "jeans" && (
          <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-56 sm:h-56" fill="none">
            <path
              d="M66 32H154L164 192H124L110 104L96 192H56L66 32Z"
              stroke="#DCE8D7"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M65 52H155" stroke="#C6F36B" strokeWidth="1.8" />
            <rect x="74" y="64" width="24" height="24" rx="2" stroke="#DCE8D7" strokeOpacity="0.6" strokeWidth="1.5" />
            <rect x="122" y="64" width="24" height="24" rx="2" stroke="#DCE8D7" strokeOpacity="0.6" strokeWidth="1.5" />
            <path d="M60 116H104M116 116H160" stroke="#C6F36B" strokeWidth="1.6" strokeDasharray="5 4" />
            <path d="M62 152L94 146" stroke="#DCE8D7" strokeOpacity="0.4" strokeWidth="1.5" />
          </svg>
        )}

        {example.beforeKey === "jar" && (
          <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-56 sm:h-56" fill="none">
            <rect x="78" y="34" width="64" height="16" rx="3" stroke="#C6F36B" strokeWidth="2" />
            <path
              d="M84 50H136V64L150 80V182C150 190.837 142.837 198 134 198H86C77.163 198 70 190.837 70 182V80L84 64V50Z"
              stroke="#DCE8D7"
              strokeWidth="2.2"
            />
            <path d="M88 86V176M103 86V176M117 86V176M132 86V176" stroke="#DCE8D7" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="110" cy="42" r="4" stroke="#C6F36B" strokeWidth="1.5" />
          </svg>
        )}

        {example.beforeKey === "cardboard" && (
          <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-56 sm:h-56" fill="none">
            <path
              d="M44 74L110 42L176 74V154L110 186L44 154V74Z"
              stroke="#DCE8D7"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M44 74L110 106L176 74M110 106V186" stroke="#DCE8D7" strokeWidth="2" />
            <path d="M110 42L78 58L142 90L176 74" stroke="#C6F36B" strokeWidth="1.6" strokeDasharray="4 4" />
            <path d="M56 122L98 142" stroke="#C6F36B" strokeWidth="1.6" strokeDasharray="5 4" />
          </svg>
        )}
      </div>

      <div className="relative z-10">
        <p className="font-display text-lg font-bold text-white">{example.beforeLabel}</p>
        <p className="text-xs text-[#DCE8D7]/75 mt-1">{example.beforeMaterial}</p>
      </div>
    </div>
  );
};

export const BeforeAfterShowcase: React.FC<BeforeAfterShowcaseProps> = ({
  onOpenProjectById,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [afterImgFailed, setAfterImgFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const activeExample = BEFORE_AFTER_EXAMPLES[activeIndex];

  const updateSliderFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <section
      id="how-it-works"
      className="relative pt-32 pb-28 bg-[#092820] bg-studio-grain text-white overflow-hidden min-h-[85vh]"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mb-14"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6F36B] mb-3">
              How ReLife AI Works
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
              From overlooked waste to functional design in three steps.
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <SpotlightCard key={step.num} step={step} idx={idx} />
            ))}
          </div>
        </div>

        {/* Before & After Comparison Showcase */}
        <div className="pt-20 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6F36B] mb-3">
                Before &amp; After Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
                Drag to reveal the transformation.
              </h2>
            </div>

            {/* Selector Tabs with layoutId active pill */}
            <div className="flex flex-wrap gap-2">
              {BEFORE_AFTER_EXAMPLES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <motion.button
                    {...subtleButtonMotion}
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setAfterImgFailed(false);
                      setSliderPos(50);
                    }}
                    className={`relative px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? "text-[#092820]"
                        : "bg-[#123B2F] text-[#DCE8D7] hover:bg-[#123B2F]/80 border border-white/10"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="before-after-active-tab"
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-[#C6F36B]"
                      />
                    )}
                    <span className="relative z-10">
                      {item.beforeLabel.split(" ").slice(-2).join(" ")} →{" "}
                      {item.afterLabel.split(" ").slice(-1)[0]}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 perspective-1200">
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label={`Before and after comparison for ${activeExample.afterLabel}`}
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={Math.round(sliderPos)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") setSliderPos((p) => Math.max(5, p - 5));
                  if (e.key === "ArrowRight") setSliderPos((p) => Math.min(95, p + 5));
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 bg-[#123B2F] shadow-[0_24px_64px_rgba(0,0,0,0.4)] cursor-ew-resize select-none touch-none focus-visible:outline-2 focus-visible:outline-[#C6F36B]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeExample.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    {!afterImgFailed ? (
                      <img
                        src={activeExample.afterImage}
                        alt={activeExample.afterLabel}
                        referrerPolicy="no-referrer"
                        onError={() => setAfterImgFailed(true)}
                        draggable={false}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#123B2F] flex items-center justify-center p-8 text-center">
                        <Sparkles className="w-10 h-10 text-[#C6F36B]" />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-6 right-6 z-10 text-right pointer-events-none">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#C6F36B]">
                    After · Upcycled Piece
                  </span>
                  <p className="font-display text-lg font-bold text-white mt-0.5">
                    {activeExample.afterLabel}
                  </p>
                </div>

                <div
                  className="absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <BeforeBlueprintVisual example={activeExample} />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-[2px] bg-[#C6F36B] shadow-[0_0_16px_rgba(198,243,107,0.8)] z-20 pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#C6F36B] text-[#092820] shadow-2xl flex items-center justify-center border-2 border-[#092820]">
                    <MoveHorizontal className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#123B2F] rounded-3xl border border-white/10 p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-xs text-[#C6F36B] uppercase tracking-wider">
                    Transformation Pair
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-2 tracking-tight">
                    {activeExample.beforeLabel} → {activeExample.afterLabel}
                  </h3>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10 text-sm">
                  <div>
                    <p className="text-xs text-[#DCE8D7]/60">Original Material</p>
                    <p className="font-medium text-white mt-0.5">
                      {activeExample.beforeMaterial}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#DCE8D7]/60">Typical Mass</p>
                    <p className="font-mono text-xs text-[#C6F36B] mt-0.5">
                      {activeExample.beforeWeight}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#DCE8D7]/60">Reimagined Function</p>
                    <p className="font-medium text-white mt-0.5">
                      {activeExample.afterUsage}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs text-[#DCE8D7]/70 mb-2.5">Quick Inspect</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Before", val: 92 },
                      { label: "50 / 50", val: 50 },
                      { label: "After", val: 8 },
                    ].map((preset) => (
                      <motion.button
                        {...subtleButtonMotion}
                        key={preset.label}
                        type="button"
                        onClick={() => setSliderPos(preset.val)}
                        className="py-2 px-3 rounded-xl bg-[#092820]/75 hover:bg-[#092820] text-xs font-medium text-[#DCE8D7] transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              <motion.button
                {...primaryButtonMotion}
                type="button"
                onClick={() => onOpenProjectById(activeExample.linkedProjectId)}
                className="group relative overflow-hidden mt-8 w-full py-4 px-5 rounded-xl bg-[#C6F36B] text-[#092820] font-semibold text-sm hover:bg-[#d3f788] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none"
                />
                <span className="relative z-10">View Step-by-Step Guide</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
