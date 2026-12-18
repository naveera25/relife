import React, { useState } from "react";
import { motion } from "framer-motion";
import { X, Mail, CheckCircle2 } from "lucide-react";
import { PageRoute } from "../routes";
import { primaryButtonMotion, subtleButtonMotion, iconButtonMotion } from "../motion/buttonMotion";

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [modalType, setModalType] = useState<"contact" | "privacy" | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) return;
    setContactSubmitted(true);
    setContactEmail("");
    setContactMessage("");
  };

  return (
    <>
      <footer className="bg-[#092820] text-white pt-16 pb-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-10 pb-12 border-b border-white/10">
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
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
              </div>
              <p className="mt-3 font-display text-xl font-semibold text-[#C6F36B]">
                Transform Waste Into Wonder.
              </p>
              <p className="mt-2 text-sm text-[#DCE8D7]/70 leading-relaxed">
                Don&apos;t Throw It. Transform It. Practical AI-guided upcycling for everyday objects.
              </p>
            </div>

            <div className="flex flex-wrap gap-12 sm:gap-16 text-sm">
              <div>
                <p className="font-semibold text-white mb-3">Pages</p>
                <ul className="space-y-2 text-[#DCE8D7]/75">
                  {[
                    { label: "Home", route: "/" as PageRoute },
                    { label: "AI Studio", route: "/studio" as PageRoute },
                    { label: "How It Works", route: "/how-it-works" as PageRoute },
                    { label: "Inspiration", route: "/inspiration" as PageRoute },
                    { label: "Eco Impact", route: "/impact" as PageRoute },
                    { label: "About", route: "/about" as PageRoute },
                  ].map((item) => (
                    <li key={item.route}>
                      <motion.button
                        {...subtleButtonMotion}
                        type="button"
                        onClick={() => onNavigate(item.route)}
                        className="hover:text-[#C6F36B] transition-colors cursor-pointer"
                      >
                        {item.label}
                      </motion.button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold text-white mb-3">Connect</p>
                <ul className="space-y-2 text-[#DCE8D7]/75">
                  <li>
                    <motion.button
                      {...subtleButtonMotion}
                      type="button"
                      onClick={() => {
                        setContactSubmitted(false);
                        setModalType("contact");
                      }}
                      className="hover:text-[#C6F36B] transition-colors cursor-pointer"
                    >
                      Contact
                    </motion.button>
                  </li>
                  <li>
                    <motion.button
                      {...subtleButtonMotion}
                      type="button"
                      onClick={() => setModalType("privacy")}
                      className="hover:text-[#C6F36B] transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </motion.button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DCE8D7]/60">
            <p>© {new Date().getFullYear()} ReLife AI. Built for circular creativity.</p>

            <div className="flex items-center gap-3">
              <motion.button
                {...iconButtonMotion}
                type="button"
                aria-label="Instagram"
                onClick={() => setModalType("contact")}
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center hover:border-[#C6F36B] hover:text-[#C6F36B] transition-colors cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </motion.button>
              <motion.button
                {...iconButtonMotion}
                type="button"
                aria-label="YouTube"
                onClick={() => setModalType("contact")}
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center hover:border-[#C6F36B] hover:text-[#C6F36B] transition-colors cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <path d="M10 9L15 12L10 15V9Z" fill="currentColor" />
                </svg>
              </motion.button>
              <motion.button
                {...iconButtonMotion}
                type="button"
                aria-label="Email Contact"
                onClick={() => setModalType("contact")}
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center hover:border-[#C6F36B] hover:text-[#C6F36B] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </footer>

      {modalType && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#092820]/75 backdrop-blur-sm"
          onClick={() => setModalType(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#F7F5EC] text-[#092820] rounded-2xl border border-[#092820]/15 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-bold">
                {modalType === "contact" ? "Contact ReLife AI" : "Privacy Policy"}
              </h3>
              <motion.button
                {...iconButtonMotion}
                type="button"
                aria-label="Close modal"
                onClick={() => setModalType(null)}
                className="w-9 h-9 rounded-lg hover:bg-[#092820]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {modalType === "privacy" ? (
              <div className="space-y-3 text-sm text-[#092820]/80 leading-relaxed">
                <p>
                  <strong>Image Processing:</strong> Photos uploaded in the AI Transformation Studio are sent securely to our server endpoint solely for object identification and upcycling blueprint generation. ReLife AI uses stateless processing and does not store your uploaded images on our servers.
                </p>
                <p>
                  <strong>Local Progress Storage:</strong> Your Eco Impact Dashboard counters and completed project IDs are saved locally in your browser via <code className="font-mono text-xs">localStorage</code> so your personal progress persists between visits.
                </p>
                <p>
                  <strong>Chat Conversations:</strong> Messages sent to ReLife Buddy are processed to answer your DIY and sustainability questions and are not persisted server-side.
                </p>
              </div>
            ) : contactSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#123B2F] mx-auto" />
                <p className="font-display text-lg font-bold">Message Received</p>
                <p className="text-sm text-[#092820]/70">
                  Thank you for reaching out to the ReLife AI community team.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-[#092820]/15 focus:outline-none focus:border-[#123B2F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Message or Project Suggestion
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Share a transformation story or question..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-[#092820]/15 focus:outline-none focus:border-[#123B2F]"
                  />
                </div>
                <motion.button
                  {...primaryButtonMotion}
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#123B2F] text-white text-sm font-semibold hover:bg-[#092820] transition-colors cursor-pointer"
                >
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </>
  );
};
