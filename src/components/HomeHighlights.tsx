import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ScanLine, SlidersHorizontal, Compass, BarChart3, Leaf } from "lucide-react";
import { PageRoute } from "../routes";
import { primaryButtonMotion, subtleButtonMotion } from "../motion/buttonMotion";

interface HomeHighlightsProps {
  onNavigate: (route: PageRoute) => void;
}

const EXPERIENCE_CARDS: {
  num: string;
  title: string;
  description: string;
  cta: string;
  route: PageRoute;
  icon: React.ReactNode;
  span: string;
  dark?: boolean;
}[] = [
  {
    num: "01.",
    title: "AI Transformation Studio",
    description:
      "Drop a photo of any unused household item. Gemini Vision identifies the material and creates three custom DIY blueprints with safety steps.",
    cta: "Open AI Studio",
    route: "/studio",
    icon: <ScanLine className="w-5 h-5 text-[#C6F36B]" />,
    span: "lg:col-span-7",
    dark: true,
  },
  {
    num: "02.",
    title: "Before & After Showcase",
    description:
      "Slide between raw discarded items and finished craft designs—from PET bottles to fluted planters and denim jeans to market totes.",
    cta: "Explore Showcase",
    route: "/how-it-works",
    icon: <SlidersHorizontal className="w-5 h-5 text-[#123B2F]" />,
    span: "lg:col-span-5",
  },
  {
    num: "03.",
    title: "Creative Inspiration Gallery",
    description:
      "Filter curated upcycling projects across Plastic Reuse, Paper Crafts, Old Clothes, Glass Transformation, Home Decor, and DIY Furniture.",
    cta: "Browse Inspiration",
    route: "/inspiration",
    icon: <Compass className="w-5 h-5 text-[#123B2F]" />,
    span: "lg:col-span-4",
  },
  {
    num: "04.",
    title: "Eco Impact Dashboard",
    description:
      "Track items reused, DIY builds completed, and rough estimated waste avoided across material streams in your personal ledger.",
    cta: "View Eco Impact",
    route: "/impact",
    icon: <BarChart3 className="w-5 h-5 text-[#123B2F]" />,
    span: "lg:col-span-4",
  },
  {
    num: "05.",
    title: "Our Circular Mission",
    description:
      "Discover the principles behind ReLife AI—Small Changes, Meaningful Impact—and how everyday craft extends product lifespans.",
    cta: "Read About Us",
    route: "/about",
    icon: <Leaf className="w-5 h-5 text-[#123B2F]" />,
    span: "lg:col-span-4",
  },
];

export const HomeHighlights: React.FC<HomeHighlightsProps> = ({ onNavigate }) => {
  return (
    <section id="home-directory" className="py-24 bg-[#F7F5EC]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#123B2F] mb-3">
              Explore the Platform
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#092820] [text-wrap:balance]">
              Five dedicated spaces for creative reuse.
            </h2>
          </div>
          <p className="text-base text-[#092820]/75 max-w-md">
            Jump straight into AI item scanning, interactive transformations, curated guides, or your personal impact ledger.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {EXPERIENCE_CARDS.map((card, idx) => (
            <motion.div
              key={card.route}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className={`${card.span} rounded-3xl p-7 sm:p-8 border flex flex-col justify-between transition-shadow duration-300 ${
                card.dark
                  ? "bg-[#092820] text-white border-[#092820] shadow-[0_24px_60px_rgba(9,40,32,0.16)]"
                  : "bg-white text-[#092820] border-[#092820]/10 hover:border-[#123B2F]/35 hover:shadow-[0_18px_40px_rgba(9,40,32,0.06)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      card.dark ? "text-[#C6F36B]" : "text-[#123B2F]"
                    }`}
                  >
                    {card.num}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      card.dark ? "bg-[#123B2F]" : "bg-[#DCE8D7]/60"
                    }`}
                  >
                    {card.icon}
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {card.title}
                </h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    card.dark ? "text-[#DCE8D7]/80" : "text-[#092820]/70"
                  }`}
                >
                  {card.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-current/10">
                {card.dark ? (
                  <motion.button
                    {...primaryButtonMotion}
                    type="button"
                    onClick={() => onNavigate(card.route)}
                    className="group relative overflow-hidden inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C6F36B] text-[#092820] text-xs font-semibold hover:bg-[#d3f788] transition-colors cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none"
                    />
                    <span className="relative z-10">{card.cta}</span>
                    <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                ) : (
                  <motion.button
                    {...subtleButtonMotion}
                    type="button"
                    onClick={() => onNavigate(card.route)}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F7F5EC] text-[#092820] text-xs font-semibold hover:bg-[#C6F36B] transition-colors cursor-pointer"
                  >
                    <span>{card.cta}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
