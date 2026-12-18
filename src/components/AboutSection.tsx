import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";
import { ABOUT_IMAGE } from "../data/projects";
import { PageRoute } from "../routes";
import { primaryButtonMotion, subtleButtonMotion } from "../motion/buttonMotion";

interface AboutSectionProps {
  onNavigate: (route: PageRoute) => void;
}

const PRINCIPLES = [
  {
    num: "01.",
    title: "Reduce Waste.",
    desc: "Intercept useful materials—PET bottles, glass jars, denim, and corrugated kraft—before they enter single-use disposal streams.",
  },
  {
    num: "02.",
    title: "Reuse Creatively.",
    desc: "Pair computer vision with practical craft engineering so everyday households can build functional, tasteful objects without specialized factories.",
  },
  {
    num: "03.",
    title: "Reimagine Possibilities.",
    desc: "Shift how we look at objects around us—seeing structural potential, texture, and longevity where others only see leftovers.",
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.07, 1.02, 1.07]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative pt-32 pb-28 bg-[#F7F5EC] overflow-hidden min-h-[85vh]"
    >
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -bottom-32 -left-32 w-[480px] h-[480px] opacity-20"
      >
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
          <path
            d="M200,45 C295,50 365,120 355,215 C345,310 270,360 185,355 C100,350 40,275 45,185 C50,95 105,40 200,45 Z"
            stroke="#123B2F"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
        </svg>
      </motion.div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="w-full h-full min-h-[380px] rounded-3xl overflow-hidden border border-[#092820]/10 bg-[#123B2F] shadow-[0_24px_54px_rgba(9,40,32,0.08)] relative">
              {!imgFailed ? (
                <motion.img
                  style={{ y: imgY, scale: imgScale }}
                  src={ABOUT_IMAGE}
                  alt="Sustainable craft workbench with glass vessels, natural linen textiles, scissors, and botanical sketches"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover lg:h-full will-change-transform"
                />
              ) : (
                <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center p-10 text-white text-center">
                  <Leaf className="w-10 h-10 text-[#C6F36B] mb-3" />
                  <p className="font-display text-xl font-bold">
                    Crafted for Everyday Circular Living
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#123B2F] mb-3">
              About ReLife AI
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#092820] [text-wrap:balance]">
              Small Changes. Meaningful Impact.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#092820]/75 leading-relaxed">
              ReLife AI bridges artificial intelligence and hands-on making. By translating a simple photo of an unused household object into clear, safe, design-forward DIY plans, we make sustainable reuse effortless and inspiring.
            </p>

            <div className="mt-9 space-y-4">
              {PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="p-6 rounded-2xl bg-white border border-[#092820]/10 hover:border-[#123B2F]/35 transition-all"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[#123B2F]">
                      {item.num}
                    </span>
                    <h2 className="font-display text-lg font-bold text-[#092820]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-sm text-[#092820]/70 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                {...primaryButtonMotion}
                type="button"
                onClick={() => onNavigate("/studio")}
                className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#092820] text-white text-sm font-semibold hover:bg-[#123B2F] transition-colors cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                />
                <span className="relative z-10">Launch AI Studio</span>
                <ArrowRight className="relative z-10 w-4 h-4 text-[#C6F36B] transition-transform group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                {...subtleButtonMotion}
                type="button"
                onClick={() => onNavigate("/impact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#092820]/15 text-[#092820] text-sm font-semibold hover:bg-[#DCE8D7]/45 transition-colors cursor-pointer"
              >
                <span>View Eco Impact</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
