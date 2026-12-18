import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { PageRoute } from "../routes";
import { primaryButtonMotion, iconButtonMotion, subtleButtonMotion } from "../motion/buttonMotion";

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: "Home", route: "/" },
  { label: "AI Studio", route: "/studio" },
  { label: "How It Works", route: "/how-it-works" },
  { label: "Inspiration", route: "/inspiration" },
  { label: "About", route: "/about" },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-[#092820]/94 backdrop-blur-xl border-b border-white/10"
          : "bg-[#092820]/75 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("/");
          }}
          className="group font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6F36B] rounded-sm"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:rotate-45"
          >
            <path
              d="M12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12"
              stroke="#C6F36B"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M14 4.5C17.5 5 20 8.5 19.5 12C16 12.5 12.5 9.5 14 4.5Z"
              fill="#C6F36B"
            />
          </svg>
          <span>ReLife AI</span>
        </a>

        {/* Zone 2: 5 concise single-line text links with active layoutId underline */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#DCE8D7]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6F36B] rounded-sm ${
                  isActive ? "text-white font-semibold" : "hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C6F36B] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + animated mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            {...primaryButtonMotion}
            type="button"
            onClick={() => handleLinkClick("/studio")}
            className="group relative overflow-hidden hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2 text-sm font-semibold bg-[#C6F36B] text-[#092820] rounded-lg hover:bg-[#d3f788] hover:shadow-[0_0_24px_rgba(198,243,107,0.35)] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none"
            />
            <span className="relative z-10">Get Started</span>
            <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.button>

          <motion.button
            {...iconButtonMotion}
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Scroll-linked reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-[2px] w-full bg-[#C6F36B]"
      />

      {/* Smooth mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#092820] border-b border-white/10 px-6 pb-6 pt-3"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <motion.button
                    {...subtleButtonMotion}
                    key={item.route}
                    type="button"
                    onClick={() => handleLinkClick(item.route)}
                    className={`w-full text-left py-3 px-3 rounded-xl text-base font-medium border-b border-white/5 last:border-none transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#123B2F] text-[#C6F36B]"
                        : "text-[#DCE8D7] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
              <motion.button
                {...primaryButtonMotion}
                type="button"
                onClick={() => handleLinkClick("/studio")}
                className="mt-4 w-full py-3.5 px-5 text-sm font-semibold bg-[#C6F36B] text-[#092820] rounded-xl text-center cursor-pointer"
              >
                Get Started
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
