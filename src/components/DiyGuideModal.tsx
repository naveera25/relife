import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Check,
  Clock,
  ShieldAlert,
  Leaf,
  CheckCircle2,
  Wrench,
} from "lucide-react";
import { DiyStep, DifficultyLevel } from "../types";
import { primaryButtonMotion, subtleButtonMotion, iconButtonMotion } from "../motion/buttonMotion";

export interface ActiveGuideData {
  id: string;
  title: string;
  category: string;
  sourceItem: string;
  overview: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  requiredMaterials: string[];
  steps: DiyStep[];
  safetyPrecautions: string[];
  environmentalBenefit: string;
  estimatedWasteSavedKg: number;
}

interface DiyGuideModalProps {
  guide: ActiveGuideData | null;
  isAlreadyCompleted: boolean;
  onClose: () => void;
  onCompleteProject: (guide: ActiveGuideData) => void;
}

export const DiyGuideModal: React.FC<DiyGuideModalProps> = ({
  guide,
  isAlreadyCompleted,
  onClose,
  onCompleteProject,
}) => {
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [checkedMaterials, setCheckedMaterials] = useState<Record<number, boolean>>({});
  const [justCompleted, setJustCompleted] = useState(false);

  useEffect(() => {
    setCheckedSteps({});
    setCheckedMaterials({});
    setJustCompleted(false);
  }, [guide?.id]);

  useEffect(() => {
    if (!guide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [guide, onClose]);

  if (!guide) return null;

  const totalSteps = guide.steps.length;
  const completedCount = Object.values(checkedSteps).filter(Boolean).length;
  const progressPct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleMaterial = (idx: number) => {
    setCheckedMaterials((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleMarkDone = () => {
    const allDone: Record<number, boolean> = {};
    guide.steps.forEach((_, i) => {
      allDone[i] = true;
    });
    setCheckedSteps(allDone);
    setJustCompleted(true);
    onCompleteProject(guide);
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="diy-guide-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#092820]/75 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-3xl max-h-[90vh] bg-[#F7F5EC] rounded-2xl border border-[#092820]/15 shadow-2xl overflow-hidden flex flex-col"
        >
          <div className="bg-[#092820] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#C6F36B] font-medium mb-1.5">
                <span>{guide.category}</span>
                <span aria-hidden="true">·</span>
                <span>{guide.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.estimatedTime}
                </span>
              </div>
              <h3
                id="diy-guide-title"
                className="font-display text-xl sm:text-2xl font-bold tracking-tight"
              >
                {guide.title}
              </h3>
            </div>

            <motion.button
              {...iconButtonMotion}
              type="button"
              aria-label="Close DIY guide"
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="bg-white px-6 py-3.5 border-b border-[#092820]/10 shrink-0">
            <div className="flex items-center justify-between text-xs font-semibold text-[#092820] mb-2">
              <span>Build Progress</span>
              <span className="font-mono tabular-nums text-[#123B2F]">
                {completedCount} of {totalSteps} steps ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-2 bg-[#DCE8D7] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#123B2F] transition-all duration-300 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
            <div>
              <h4 className="font-display text-sm font-bold text-[#092820] mb-2">
                Project Overview
              </h4>
              <p className="text-sm text-[#092820]/80 leading-relaxed">
                {guide.overview}
              </p>
              <p className="mt-2 text-xs text-[#123B2F] font-medium">
                Base object: {guide.sourceItem} · Est. waste avoided: ~
                <span className="font-mono tabular-nums">{guide.estimatedWasteSavedKg}</span> kg
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#092820]/10 p-5">
              <h4 className="font-display text-sm font-bold text-[#092820] flex items-center gap-2 mb-3.5">
                <Wrench className="w-4 h-4 text-[#123B2F]" />
                <span>Required Materials &amp; Tools</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {guide.requiredMaterials.map((material, idx) => {
                  const checked = Boolean(checkedMaterials[idx]);
                  return (
                    <li key={idx}>
                      <motion.button
                        {...subtleButtonMotion}
                        type="button"
                        onClick={() => toggleMaterial(idx)}
                        className={`w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                          checked
                            ? "bg-[#DCE8D7]/45 border-[#123B2F]/25 text-[#092820]/60 line-through"
                            : "bg-[#F7F5EC]/60 border-[#092820]/8 text-[#092820] hover:border-[#123B2F]/30"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                            checked
                              ? "bg-[#123B2F] border-[#123B2F] text-[#C6F36B]"
                              : "border-[#092820]/25 bg-white"
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span>{material}</span>
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-[#092820] mb-3.5">
                Step-by-Step Instructions
              </h4>
              <div className="space-y-3">
                {guide.steps.map((step, idx) => {
                  const done = Boolean(checkedSteps[idx]);
                  return (
                    <motion.button
                      {...subtleButtonMotion}
                      key={idx}
                      type="button"
                      onClick={() => toggleStep(idx)}
                      className={`w-full text-left p-4 rounded-2xl border transition-colors flex items-start gap-4 cursor-pointer ${
                        done
                          ? "bg-[#DCE8D7]/45 border-[#123B2F]/30"
                          : "bg-white border-[#092820]/10 hover:border-[#123B2F]/35"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 font-mono text-xs font-semibold transition-colors ${
                          done
                            ? "bg-[#123B2F] text-[#C6F36B]"
                            : "bg-[#F7F5EC] text-[#092820] border border-[#092820]/15"
                        }`}
                      >
                        {done ? <Check className="w-4 h-4" /> : `0${idx + 1}`}
                      </span>
                      <div>
                        <p
                          className={`font-display text-sm font-bold ${
                            done ? "text-[#123B2F] line-through" : "text-[#092820]"
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-xs sm:text-sm text-[#092820]/75 mt-1 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {guide.safetyPrecautions.length > 0 && (
                <div className="p-5 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-950">
                  <h4 className="font-display text-sm font-bold flex items-center gap-2 mb-2.5">
                    <ShieldAlert className="w-4 h-4 text-amber-700" />
                    <span>Safety Tips</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs leading-relaxed list-disc list-inside">
                    {guide.safetyPrecautions.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-5 rounded-2xl bg-[#DCE8D7]/55 border border-[#123B2F]/15 text-[#092820]">
                <h4 className="font-display text-sm font-bold flex items-center gap-2 mb-2.5">
                  <Leaf className="w-4 h-4 text-[#123B2F]" />
                  <span>Environmental Benefit</span>
                </h4>
                <p className="text-xs leading-relaxed text-[#092820]/85">
                  {guide.environmentalBenefit}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white px-6 py-4 border-t border-[#092820]/10 flex flex-wrap items-center justify-between gap-4 shrink-0">
            <span className="text-xs text-[#092820]/65">
              {isAlreadyCompleted || justCompleted
                ? "Logged to your Eco Impact Dashboard."
                : "Check off steps as you build, or mark complete when finished."}
            </span>

            <div className="flex items-center gap-3">
              <motion.button
                {...subtleButtonMotion}
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#092820]/75 hover:bg-[#F7F5EC] transition-colors cursor-pointer"
              >
                Close
              </motion.button>
              <motion.button
                {...primaryButtonMotion}
                type="button"
                onClick={handleMarkDone}
                disabled={isAlreadyCompleted || justCompleted}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#123B2F] text-white text-xs font-semibold hover:bg-[#092820] disabled:bg-[#DCE8D7] disabled:text-[#123B2F] transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#C6F36B]" />
                <span>
                  {isAlreadyCompleted || justCompleted
                    ? "Project Completed"
                    : "Complete & Log Impact"}
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
