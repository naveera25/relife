import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, AlertCircle } from "lucide-react";
import { primaryButtonMotion, subtleButtonMotion, iconButtonMotion } from "../motion/buttonMotion";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  isError?: boolean;
}

interface RelifeBuddyWidgetProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  contextItem?: string;
}

const STARTER_PROMPTS = [
  "How do I safely smooth cut plastic edges?",
  "3 creative ideas for old cotton t-shirts",
  "Best glue for cardboard desk organizers?",
  "Can I turn a wine bottle into a vase safely?",
];

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={i} className="h-2" />;

    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      return (
        <div key={i} className="flex items-start gap-2 pl-1 my-0.5">
          <span className="mt-1.5 w-1 h-1 rounded-full bg-current shrink-0 opacity-70" />
          <span>{parts}</span>
        </div>
      );
    }

    return (
      <p key={i} className="my-0.5 leading-relaxed">
        {parts}
      </p>
    );
  });
}

export const RelifeBuddyWidget: React.FC<RelifeBuddyWidgetProps> = ({
  isOpen,
  onToggle,
  contextItem,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I'm ReLife Buddy. Ask me anything about creative reuse, safe cutting or gluing techniques, materials, or alternative DIY ideas.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    if (contextItem && isOpen) {
      setInput(`Give me 2 extra creative reuse tips for my ${contextItem}`);
    }
  }, [contextItem, isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const assistantMsgId = `assistant-${Date.now() + 1}`;
    const historyPayload = messages
      .filter((m) => !m.isError && m.id !== "welcome")
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantMsgId, role: "assistant", text: "" },
    ]);
    setInput("");
    setIsStreaming(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
          contextItem,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const errText =
          errData?.message ||
          "ReLife Buddy is unavailable right now. Please verify GEMINI_API_KEY in Settings > Secrets.";
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId ? { ...m, text: errText, isError: true } : m
          )
        );
        setIsStreaming(false);
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("Stream unavailable");
      }

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() || "";

        for (const evt of events) {
          const line = evt.trim();
          if (!line.startsWith("data:")) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          try {
            const payload = JSON.parse(jsonStr);
            if (payload.delta) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, text: m.text + payload.delta }
                    : m
                )
              );
            } else if (payload.error) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, text: payload.error, isError: true }
                    : m
                )
              );
            }
          } catch {
            // Ignore partial chunk JSON parse
          }
        }
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                text: "Connection error while contacting ReLife Buddy. Please try again.",
                isError: true,
              }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <motion.button
          {...primaryButtonMotion}
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => onToggle(true)}
          aria-label="Open ReLife Buddy AI assistant"
          className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#092820] text-white border border-[#C6F36B]/45 shadow-xl hover:bg-[#123B2F] hover:shadow-[0_12px_30px_rgba(9,40,32,0.3)] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 text-[#C6F36B] transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-display text-sm font-semibold whitespace-nowrap">
            ReLife Buddy
          </span>
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            aria-label="ReLife Buddy AI Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[82vh] bg-[#F7F5EC] rounded-2xl border border-[#092820]/20 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-[#092820] text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#123B2F] flex items-center justify-center border border-[#C6F36B]/30">
                  <Sparkles className="w-4 h-4 text-[#C6F36B]" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold leading-tight">
                    ReLife Buddy
                  </h3>
                  <p className="text-[11px] text-[#DCE8D7]/75">
                    DIY &amp; Sustainability Assistant
                  </p>
                </div>
              </div>

              <motion.button
                {...iconButtonMotion}
                type="button"
                aria-label="Close ReLife Buddy"
                onClick={() => onToggle(false)}
                className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm ${
                      msg.role === "user"
                        ? "bg-[#123B2F] text-white"
                        : msg.isError
                        ? "bg-amber-50 border border-amber-200 text-amber-950"
                        : "bg-white border border-[#092820]/10 text-[#092820]"
                    }`}
                  >
                    {msg.isError && (
                      <div className="flex items-center gap-1.5 font-semibold mb-1 text-amber-800">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>Notice</span>
                      </div>
                    )}
                    {msg.text ? (
                      renderFormattedText(msg.text)
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#092820]/50">
                        Thinking...
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <div ref={scrollEndRef} />
            </div>

            {messages.length <= 2 && !isStreaming && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {STARTER_PROMPTS.map((prompt) => (
                  <motion.button
                    {...subtleButtonMotion}
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-[#092820]/12 text-[11px] font-medium text-[#092820] hover:bg-[#DCE8D7]/60 transition-colors text-left cursor-pointer"
                  >
                    {prompt}
                  </motion.button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 bg-white border-t border-[#092820]/10 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about recycling, glues, DIY ideas..."
                aria-label="Ask ReLife Buddy"
                disabled={isStreaming}
                className="flex-1 px-3.5 py-2.5 text-sm rounded-xl bg-[#F7F5EC] border border-[#092820]/12 text-[#092820] placeholder:text-[#092820]/45 focus:outline-none focus:border-[#123B2F]"
              />
              <motion.button
                {...iconButtonMotion}
                type="submit"
                disabled={!input.trim() || isStreaming}
                aria-label="Send message"
                className="w-10 h-10 rounded-xl bg-[#092820] text-[#C6F36B] hover:bg-[#123B2F] disabled:opacity-40 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
