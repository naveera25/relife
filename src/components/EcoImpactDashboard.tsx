import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, RotateCcw, Info } from "lucide-react";
import { EcoStats } from "../types";
import { subtleButtonMotion } from "../motion/buttonMotion";

interface EcoImpactDashboardProps {
  stats: EcoStats;
  onLogQuickItem: (category: string, weightKg: number) => void;
  onResetStats: () => void;
}

const AnimatedNumber: React.FC<{ value: number; decimals?: number; suffix?: string }> = ({
  value,
  decimals = 0,
  suffix = "",
}) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (Math.abs(diff) < 0.001) return;

    const duration = 550;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + diff * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return (
    <span className="font-mono tabular-nums">
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const QUICK_LOG_PRESETS = [
  { label: "Plastic Bottle (~0.04 kg)", category: "Plastic Reuse", weight: 0.04 },
  { label: "Glass Jar (~0.45 kg)", category: "Glass Transformation", weight: 0.45 },
  { label: "Denim Garment (~0.68 kg)", category: "Old Clothes", weight: 0.68 },
  { label: "Cardboard Box (~0.55 kg)", category: "Paper Crafts", weight: 0.55 },
];

const STREAM_META: { name: string; color: string }[] = [
  { name: "Plastic Reuse", color: "#092820" },
  { name: "Old Clothes", color: "#123B2F" },
  { name: "Glass Transformation", color: "#346751" },
  { name: "Paper Crafts", color: "#6F9B7B" },
  { name: "Home Decor", color: "#9CC77E" },
  { name: "DIY Furniture", color: "#C6F36B" },
];

export const EcoImpactDashboard: React.FC<EcoImpactDashboardProps> = ({
  stats,
  onLogQuickItem,
  onResetStats,
}) => {
  const [hoveredStream, setHoveredStream] = useState<string | null>(null);

  const milestoneGoal = 10;
  const progressRatio = Math.min(1, stats.projectsCompleted / milestoneGoal);
  const progressPct = Math.round(progressRatio * 100);

  const totalCategoryItems = STREAM_META.reduce(
    (sum, s) => sum + (stats.categoryCounts[s.name] || 0),
    0
  );

  const ringRadius = 58;
  const ringCircumference = 2 * Math.PI * ringRadius;
  let accumulatedOffset = 0;

  const activeHoverCount = hoveredStream
    ? stats.categoryCounts[hoveredStream] || 0
    : totalCategoryItems;

  return (
    <section id="impact" className="pt-32 pb-28 bg-white min-h-[85vh]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#123B2F] mb-3">
              Eco Impact Dashboard
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#092820] [text-wrap:balance]">
              Track Your Circular Habits
            </h1>
            <p className="mt-3 text-base text-[#092820]/70">
              Every object you scan, craft, or log updates your personal reuse ledger in this browser.
            </p>
          </div>

          <motion.button
            {...subtleButtonMotion}
            type="button"
            onClick={onResetStats}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#092820]/15 text-xs font-semibold text-[#092820]/70 hover:text-[#092820] hover:bg-[#F7F5EC] transition-colors self-start lg:self-auto cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Personal Log</span>
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.4 }}
            className="p-7 rounded-3xl bg-[#F7F5EC] border border-[#092820]/10"
          >
            <p className="text-xs font-semibold text-[#123B2F]">Items Reused</p>
            <p className="text-4xl sm:text-5xl font-bold text-[#092820] mt-3">
              <AnimatedNumber value={stats.itemsReused} />
            </p>
            <p className="text-xs text-[#092820]/60 mt-2">
              Analyzed or logged items
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="p-7 rounded-3xl bg-[#F7F5EC] border border-[#092820]/10"
          >
            <p className="text-xs font-semibold text-[#123B2F]">Projects Completed</p>
            <p className="text-4xl sm:text-5xl font-bold text-[#092820] mt-3">
              <AnimatedNumber value={stats.projectsCompleted} />
            </p>
            <p className="text-xs text-[#092820]/60 mt-2">
              Completed DIY builds
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="p-7 rounded-3xl bg-[#092820] text-white border border-[#092820] shadow-lg"
          >
            <p className="text-xs font-semibold text-[#C6F36B]">
              Estimated Waste Avoided
            </p>
            <p className="text-4xl sm:text-5xl font-bold text-white mt-3">
              <AnimatedNumber value={stats.estimatedWasteAvoidedKg} decimals={2} suffix=" kg" />
            </p>
            <p className="text-xs text-[#DCE8D7]/70 mt-2">
              Estimated weight diverted
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="p-6 rounded-3xl bg-[#F7F5EC] border border-[#092820]/10 flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs font-semibold text-[#123B2F]">
                Personal Progress
              </p>
              <p className="font-mono text-3xl font-bold text-[#092820] mt-2 tabular-nums">
                {progressPct}%
              </p>
              <p className="text-xs text-[#092820]/60 mt-1">
                Goal: {milestoneGoal} builds
              </p>
            </div>

            <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-[#123B2F]/25 bg-white shrink-0 flex items-center justify-center">
              <motion.div
                aria-hidden="true"
                initial={{ y: "100%" }}
                animate={{ y: `${100 - Math.max(12, progressPct)}%` }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-[#123B2F]"
              >
                <motion.svg
                  viewBox="0 0 120 20"
                  preserveAspectRatio="none"
                  animate={{ x: ["-25%", "0%", "-25%"] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[160%] h-4 -mt-3 fill-[#123B2F]"
                >
                  <path d="M0,10 Q15,2 30,10 T60,10 T90,10 T120,10 L120,20 L0,20 Z" />
                </motion.svg>
              </motion.div>
              <span
                className={`relative z-10 font-mono text-xs font-bold tabular-nums ${
                  progressPct > 52 ? "text-[#C6F36B]" : "text-[#092820]"
                }`}
              >
                {stats.projectsCompleted}/{milestoneGoal}
              </span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-3xl bg-[#F7F5EC] border border-[#092820]/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold text-[#092820]">
                Interactive Material Stream Breakdown
              </h2>
              <span className="font-mono text-xs text-[#092820]/60 tabular-nums">
                Hover to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 flex items-center justify-center">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90">
                    <circle
                      cx="75"
                      cy="75"
                      r={ringRadius}
                      fill="none"
                      stroke="#DCE8D7"
                      strokeWidth="16"
                    />
                    {totalCategoryItems > 0 &&
                      STREAM_META.map((stream) => {
                        const count = stats.categoryCounts[stream.name] || 0;
                        if (count === 0) return null;
                        const fraction = count / totalCategoryItems;
                        const dashLength = fraction * ringCircumference;
                        const dashOffset = -accumulatedOffset;
                        accumulatedOffset += dashLength;
                        const isHighlighted = hoveredStream === stream.name;

                        return (
                          <circle
                            key={stream.name}
                            cx="75"
                            cy="75"
                            r={ringRadius}
                            fill="none"
                            stroke={stream.color}
                            strokeWidth={isHighlighted ? 21 : 16}
                            strokeDasharray={`${Math.max(0, dashLength - 2)} ${ringCircumference}`}
                            strokeDashoffset={dashOffset}
                            onMouseEnter={() => setHoveredStream(stream.name)}
                            onMouseLeave={() => setHoveredStream(null)}
                            className="transition-all duration-200 cursor-pointer"
                          />
                        );
                      })}
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
                    <span className="font-mono text-2xl font-bold text-[#092820] tabular-nums">
                      {activeHoverCount}
                    </span>
                    <span className="text-[11px] font-medium text-[#092820]/65 leading-tight mt-0.5">
                      {hoveredStream || "Total items"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-7 space-y-3">
                {STREAM_META.map((stream) => {
                  const count = stats.categoryCounts[stream.name] || 0;
                  const pct =
                    totalCategoryItems > 0
                      ? Math.round((count / totalCategoryItems) * 100)
                      : 0;
                  const isHighlighted = hoveredStream === stream.name;

                  return (
                    <div
                      key={stream.name}
                      onMouseEnter={() => setHoveredStream(stream.name)}
                      onMouseLeave={() => setHoveredStream(null)}
                      className={`p-2.5 rounded-xl transition-colors cursor-pointer ${
                        isHighlighted ? "bg-white" : "hover:bg-white/60"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-medium text-[#092820] mb-1.5">
                        <span className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-sm shrink-0"
                            style={{ backgroundColor: stream.color }}
                          />
                          <span>{stream.name}</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#123B2F]">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white border border-[#092820]/8 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(count > 0 ? 6 : 0, pct)}%` }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: stream.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-8 rounded-3xl bg-[#F7F5EC] border border-[#092820]/10 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-[#092820]">
                Log an Everyday Reuse
              </h2>
              <p className="text-xs text-[#092820]/70 mt-1.5 leading-relaxed">
                Repurposed something offline? Add it below to update your personal estimate tracker.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {QUICK_LOG_PRESETS.map((preset) => (
                  <motion.button
                    {...subtleButtonMotion}
                    key={preset.label}
                    type="button"
                    onClick={() => onLogQuickItem(preset.category, preset.weight)}
                    className="flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl bg-white border border-[#092820]/10 hover:border-[#123B2F] hover:bg-[#DCE8D7]/35 text-left text-xs font-medium text-[#092820] transition-colors cursor-pointer"
                  >
                    <span className="truncate">{preset.label}</span>
                    <Plus className="w-3.5 h-3.5 text-[#123B2F] shrink-0" />
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-white border border-[#092820]/10 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#123B2F] shrink-0 mt-0.5" />
              <p className="text-xs text-[#092820]/70 leading-relaxed">
                <strong className="text-[#092820] font-semibold">Estimates Only:</strong>{" "}
                All waste-avoidance figures and progress metrics are rough educational estimates based on typical household object weights, not verified environmental measurements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
