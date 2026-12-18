import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { HomeHighlights } from "./components/HomeHighlights";
import { OrganicWaveDivider } from "./components/OrganicWaveDivider";
import { TransformationStudio } from "./components/TransformationStudio";
import { BeforeAfterShowcase } from "./components/BeforeAfterShowcase";
import { DiscoveryGallery } from "./components/DiscoveryGallery";
import { DiyGuideModal, ActiveGuideData } from "./components/DiyGuideModal";
import { EcoImpactDashboard } from "./components/EcoImpactDashboard";
import { AboutSection } from "./components/AboutSection";
import { RelifeBuddyWidget } from "./components/RelifeBuddyWidget";
import { Footer } from "./components/Footer";
import { DISCOVERY_PROJECTS } from "./data/projects";
import { DiscoveryProject, EcoStats, TransformationIdea } from "./types";
import { normalizeRoute, PAGE_ROUTES, PageRoute } from "./routes";

const STORAGE_KEY = "relife_eco_stats_v1";

const DEFAULT_ECO_STATS: EcoStats = {
  itemsReused: 3,
  projectsCompleted: 2,
  estimatedWasteAvoidedKg: 1.25,
  completedProjectIds: [],
  categoryCounts: {
    "Plastic Reuse": 1,
    "Old Clothes": 1,
    "Glass Transformation": 1,
    "Paper Crafts": 0,
    "Home Decor": 0,
    "DIY Furniture": 0,
  },
};

const EMPTY_ECO_STATS: EcoStats = {
  itemsReused: 0,
  projectsCompleted: 0,
  estimatedWasteAvoidedKg: 0,
  completedProjectIds: [],
  categoryCounts: {
    "Plastic Reuse": 0,
    "Old Clothes": 0,
    "Glass Transformation": 0,
    "Paper Crafts": 0,
    "Home Decor": 0,
    "DIY Furniture": 0,
  },
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [activeGuide, setActiveGuide] = useState<ActiveGuideData | null>(null);
  const [buddyOpen, setBuddyOpen] = useState(false);
  const [buddyContextItem, setBuddyContextItem] = useState<string | undefined>(
    undefined
  );

  const [ecoStats, setEcoStats] = useState<EcoStats>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as EcoStats;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_ECO_STATS;
  });

  useEffect(() => {
    document.title = PAGE_ROUTES[currentRoute].title;
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ecoStats));
    } catch {
      // Ignore storage errors
    }
  }, [ecoStats]);

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (active && typeof data?.aiConfigured === "boolean") {
          setAiConfigured(data.aiConfigured);
        }
      })
      .catch(() => {
        if (active) setAiConfigured(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const navigateTo = useCallback(
    (route: PageRoute) => {
      if (route !== currentRoute) {
        window.history.pushState({}, "", route);
        setCurrentRoute(route);
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    },
    [currentRoute]
  );

  const openDiscoveryProject = (project: DiscoveryProject) => {
    setActiveGuide({
      id: project.id,
      title: project.title,
      category: project.category,
      sourceItem: project.sourceItem,
      overview: project.description,
      difficulty: project.difficulty,
      estimatedTime: project.estimatedTime,
      requiredMaterials: project.requiredMaterials,
      steps: project.steps,
      safetyPrecautions: project.safetyPrecautions,
      environmentalBenefit: project.environmentalBenefit,
      estimatedWasteSavedKg: project.estimatedWasteSavedKg,
    });
  };

  const openProjectById = (projectId: string) => {
    const found = DISCOVERY_PROJECTS.find((p) => p.id === projectId);
    if (found) {
      openDiscoveryProject(found);
    }
  };

  const openAiIdeaGuide = (idea: TransformationIdea, sourceObject: string) => {
    setActiveGuide({
      id: `ai-${idea.id}-${idea.title.slice(0, 12)}`,
      title: idea.title,
      category: "AI Transformation",
      sourceItem: sourceObject,
      overview: idea.tagline,
      difficulty: idea.difficulty,
      estimatedTime: idea.estimatedTime,
      requiredMaterials: idea.requiredMaterials,
      steps: idea.steps,
      safetyPrecautions: idea.safetyPrecautions,
      environmentalBenefit: idea.environmentalBenefit,
      estimatedWasteSavedKg: idea.estimatedWasteSavedKg || 0.25,
    });
  };

  const handleCompleteProject = (guide: ActiveGuideData) => {
    setEcoStats((prev) => {
      if (prev.completedProjectIds.includes(guide.id)) {
        return prev;
      }
      const catKey =
        guide.category in prev.categoryCounts ? guide.category : "Home Decor";
      return {
        itemsReused: prev.itemsReused + 1,
        projectsCompleted: prev.projectsCompleted + 1,
        estimatedWasteAvoidedKg: Number(
          (prev.estimatedWasteAvoidedKg + (guide.estimatedWasteSavedKg || 0.25)).toFixed(2)
        ),
        completedProjectIds: [...prev.completedProjectIds, guide.id],
        categoryCounts: {
          ...prev.categoryCounts,
          [catKey]: (prev.categoryCounts[catKey] || 0) + 1,
        },
      };
    });
  };

  const handleItemAnalyzed = (objectName: string, weightKg: number) => {
    setBuddyContextItem(objectName);
    setEcoStats((prev) => ({
      ...prev,
      itemsReused: prev.itemsReused + 1,
      estimatedWasteAvoidedKg: Number(
        (prev.estimatedWasteAvoidedKg + Math.max(0.03, weightKg)).toFixed(2)
      ),
    }));
  };

  const handleLogQuickItem = (category: string, weightKg: number) => {
    setEcoStats((prev) => ({
      ...prev,
      itemsReused: prev.itemsReused + 1,
      estimatedWasteAvoidedKg: Number(
        (prev.estimatedWasteAvoidedKg + weightKg).toFixed(2)
      ),
      categoryCounts: {
        ...prev.categoryCounts,
        [category]: (prev.categoryCounts[category] || 0) + 1,
      },
    }));
  };

  const handleResetStats = () => {
    setEcoStats(EMPTY_ECO_STATS);
  };

  const getFooterTopBg = (route: PageRoute) => {
    if (route === "/how-it-works") return "#092820";
    if (route === "/impact") return "#FFFFFF";
    return "#F7F5EC";
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F5EC] text-[#092820]">
        <Navbar currentRoute={currentRoute} onNavigate={navigateTo} />

        <main className="flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              {currentRoute === "/" && (
                <>
                  <HeroSection
                    onTransformClick={() => navigateTo("/studio")}
                    onExploreClick={() => navigateTo("/inspiration")}
                    onScrollDownClick={() => {
                      document
                        .getElementById("home-directory")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  />
                  <OrganicWaveDivider fromColor="#092820" toColor="#F7F5EC" />
                  <HomeHighlights onNavigate={navigateTo} />
                </>
              )}

              {currentRoute === "/studio" && (
                <TransformationStudio
                  aiConfigured={aiConfigured}
                  onSelectIdeaForGuide={openAiIdeaGuide}
                  onAskBuddy={(contextObject) => {
                    setBuddyContextItem(contextObject);
                    setBuddyOpen(true);
                  }}
                  onItemAnalyzed={handleItemAnalyzed}
                />
              )}

              {currentRoute === "/how-it-works" && (
                <BeforeAfterShowcase onOpenProjectById={openProjectById} />
              )}

              {currentRoute === "/inspiration" && (
                <DiscoveryGallery onSelectProject={openDiscoveryProject} />
              )}

              {currentRoute === "/impact" && (
                <EcoImpactDashboard
                  stats={ecoStats}
                  onLogQuickItem={handleLogQuickItem}
                  onResetStats={handleResetStats}
                />
              )}

              {currentRoute === "/about" && (
                <AboutSection onNavigate={navigateTo} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {currentRoute !== "/how-it-works" && (
          <OrganicWaveDivider
            fromColor={getFooterTopBg(currentRoute)}
            toColor="#092820"
            flip
          />
        )}

        <Footer onNavigate={navigateTo} />

        <DiyGuideModal
          guide={activeGuide}
          isAlreadyCompleted={
            activeGuide ? ecoStats.completedProjectIds.includes(activeGuide.id) : false
          }
          onClose={() => setActiveGuide(null)}
          onCompleteProject={handleCompleteProject}
        />

        <RelifeBuddyWidget
          isOpen={buddyOpen}
          onToggle={setBuddyOpen}
          contextItem={buddyContextItem}
        />
      </div>
    </MotionConfig>
  );
}
