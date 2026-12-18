import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, Clock } from "lucide-react";
import { DISCOVERY_CATEGORIES, DISCOVERY_PROJECTS } from "../data/projects";
import { DiscoveryProject, ProjectCategory } from "../types";
import { subtleButtonMotion, primaryButtonMotion } from "../motion/buttonMotion";

interface DiscoveryGalleryProps {
  onSelectProject: (project: DiscoveryProject) => void;
}

const CraftVectorPlate: React.FC<{
  illustrationKey?: "paper" | "furniture" | "decor" | "plastic";
  title: string;
}> = ({ illustrationKey, title }) => {
  return (
    <div className="w-full h-full bg-[#123B2F] flex flex-col items-center justify-center p-6 relative overflow-hidden group-hover:bg-[#0f3328] transition-colors duration-300">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25 transition-transform duration-700 group-hover:scale-110"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(198,243,107,0.38), transparent 60%)",
        }}
      />
      {illustrationKey === "paper" && (
        <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10 transition-transform duration-500 group-hover:scale-105" fill="none">
          <ellipse cx="90" cy="48" rx="54" ry="14" stroke="#C6F36B" strokeWidth="2" />
          <path
            d="M36 48L48 104C48 111.732 66.804 118 90 118C113.196 118 132 111.732 132 104L144 48"
            stroke="#DCE8D7"
            strokeWidth="2.2"
          />
          <path d="M40 68C60 76 120 76 140 68M44 88C64 96 116 96 136 88" stroke="#DCE8D7" strokeOpacity="0.6" strokeWidth="1.6" />
        </svg>
      )}
      {illustrationKey === "furniture" && (
        <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10 transition-transform duration-500 group-hover:scale-105" fill="none">
          <rect x="34" y="28" width="112" height="44" rx="2" stroke="#C6F36B" strokeWidth="2" />
          <rect x="42" y="72" width="96" height="44" rx="2" stroke="#DCE8D7" strokeWidth="2" />
          <path d="M34 43H146M34 57H146M42 87H138M42 101H138" stroke="#DCE8D7" strokeOpacity="0.55" strokeWidth="1.5" />
        </svg>
      )}
      {illustrationKey === "decor" && (
        <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10 transition-transform duration-500 group-hover:scale-105" fill="none">
          <path d="M52 116V68L62 56V40H74V56L84 68V116H52Z" stroke="#DCE8D7" strokeWidth="2" />
          <path d="M96 116V54L104 42V26H118V42L126 54V116H96Z" stroke="#C6F36B" strokeWidth="2" />
          <path d="M52 84H84M52 92H84M96 70H126" stroke="#DCE8D7" strokeOpacity="0.6" strokeWidth="1.5" />
        </svg>
      )}
      {illustrationKey === "plastic" && (
        <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10 transition-transform duration-500 group-hover:scale-105" fill="none">
          <path d="M40 34H140V114H40V34Z" stroke="#DCE8D7" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M56 48H90V100H56V64L74 48" stroke="#C6F36B" strokeWidth="2" strokeLinejoin="round" />
          <path d="M100 54H130V100H100V72L116 54" stroke="#DCE8D7" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )}
      <span className="relative z-10 mt-2 font-mono text-[11px] text-[#DCE8D7]/75 truncate max-w-full">
        {title}
      </span>
    </div>
  );
};

export const DiscoveryGallery: React.FC<DiscoveryGalleryProps> = ({
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DISCOVERY_PROJECTS.filter((proj) => {
      const matchesCategory =
        selectedCategory === "All" || proj.category === selectedCategory;
      const matchesSearch =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.description.toLowerCase().includes(q) ||
        proj.sourceItem.toLowerCase().includes(q) ||
        proj.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const useAsymmetricBento =
    selectedCategory === "All" && !searchQuery.trim() && filteredProjects.length >= 6;

  const getBentoSpanClass = (idx: number) => {
    if (!useAsymmetricBento) return "lg:col-span-4";
    const pattern = [
      "lg:col-span-7",
      "lg:col-span-5",
      "lg:col-span-4",
      "lg:col-span-4",
      "lg:col-span-4",
      "lg:col-span-5",
      "lg:col-span-7",
      "lg:col-span-12",
    ];
    return pattern[idx % pattern.length];
  };

  return (
    <section id="discover" className="pt-32 pb-28 bg-[#F7F5EC] min-h-[85vh]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#123B2F] mb-3">
              Creative Discovery
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#092820] [text-wrap:balance]">
              Curated Upcycling Inspiration
            </h1>
            <p className="mt-3 text-base text-[#092820]/75">
              Browse practical builds across six everyday material categories, each with complete step-by-step instructions.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#092820]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bottles, denim, glass, lamps..."
              aria-label="Search upcycling projects"
              className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-white border border-[#092820]/15 text-[#092820] placeholder:text-[#092820]/45 focus:outline-none focus:border-[#123B2F] transition-colors"
            />
          </div>
        </motion.div>

        {/* Animated LayoutId Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project Categories"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-12"
        >
          {DISCOVERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <motion.button
                {...subtleButtonMotion}
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "text-[#C6F36B]"
                    : "text-[#092820]/75 hover:text-[#092820] bg-white/70 border border-[#092820]/10"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="discovery-active-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#092820]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid / Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#092820]/10 p-12 text-center">
            <p className="font-display text-lg font-bold text-[#092820]">
              No matching projects found
            </p>
            <p className="text-sm text-[#092820]/65 mt-1.5">
              Try clearing your search or switching back to all categories.
            </p>
            <motion.button
              {...primaryButtonMotion}
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#123B2F] text-white text-xs font-semibold hover:bg-[#092820] transition-colors cursor-pointer"
            >
              Reset Filters
            </motion.button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const isWideRow = useAsymmetricBento && idx === 7;
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4 }}
                    className={`${getBentoSpanClass(
                      idx
                    )} group bg-white rounded-3xl border border-[#092820]/10 overflow-hidden flex ${
                      isWideRow ? "flex-col lg:flex-row" : "flex-col"
                    } justify-between hover:border-[#123B2F]/40 hover:shadow-[0_22px_48px_rgba(9,40,32,0.08)] transition-all duration-300`}
                  >
                    <div className={isWideRow ? "lg:w-5/12 shrink-0" : ""}>
                      <div
                        className={`overflow-hidden bg-[#123B2F] relative ${
                          isWideRow
                            ? "h-full min-h-[240px]"
                            : useAsymmetricBento && (idx === 0 || idx === 6)
                            ? "aspect-[16/10]"
                            : "aspect-[4/3]"
                        }`}
                      >
                        {project.image && !failedImages[project.id] ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <CraftVectorPlate
                            illustrationKey={project.illustrationKey}
                            title={project.sourceItem}
                          />
                        )}
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#123B2F] font-medium mb-2.5">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.difficulty}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#092820]/65">
                            <Clock className="w-3 h-3" />
                            {project.estimatedTime}
                          </span>
                        </div>

                        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#092820] group-hover:text-[#123B2F] transition-colors">
                          {project.title}
                        </h2>

                        <p className="mt-2.5 text-sm text-[#092820]/70 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="px-6 sm:px-7 pb-6 pt-3 flex items-center justify-between border-t border-[#092820]/6 mt-auto">
                        <span className="text-xs text-[#092820]/55 truncate max-w-[55%]">
                          From: {project.sourceItem}
                        </span>
                        <motion.button
                          {...primaryButtonMotion}
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F7F5EC] text-[#092820] text-xs font-semibold group-hover:bg-[#C6F36B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>View Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
