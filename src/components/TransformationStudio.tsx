import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  ImagePlus,
  RefreshCw,
  Trash2,
  ScanLine,
  ArrowUpRight,
  ShieldAlert,
  Leaf,
  Clock,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { AnalysisResult, TransformationIdea } from "../types";
import { SAMPLE_DEMO_ANALYSIS } from "../data/projects";
import { primaryButtonMotion, subtleButtonMotion } from "../motion/buttonMotion";

interface TransformationStudioProps {
  aiConfigured: boolean | null;
  onSelectIdeaForGuide: (idea: TransformationIdea, sourceObject: string) => void;
  onAskBuddy: (contextObject: string) => void;
  onItemAnalyzed: (objectName: string, weightKg: number) => void;
}

const SCAN_MESSAGES = [
  "Scanning object contours and geometry...",
  "Identifying surface material and condition...",
  "Designing 3 tailored reuse blueprints...",
  "Verifying safety precautions and tool list...",
];

const QUICK_TEST_SAMPLES = [
  {
    label: "Plastic Bottle Planter",
    src: "/src/assets/images/project_planter_after_1797409699081.jpg",
    note: "Clear PET bottle sample",
  },
  {
    label: "Old Denim Jeans",
    src: "/src/assets/images/project_tote_after_1797409695066.jpg",
    note: "Worn cotton denim textile",
  },
  {
    label: "Ribbed Glass Jar",
    src: "/src/assets/images/project_lamp_after_1797409696855.jpg",
    note: "Amber glass container",
  },
];

export const TransformationStudio: React.FC<TransformationStudioProps> = ({
  aiConfigured,
  onSelectIdeaForGuide,
  onAskBuddy,
  onItemAnalyzed,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [itemNotes, setItemNotes] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [missingKeyNotice, setMissingKeyNotice] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isDemoOutput, setIsDemoOutput] = useState(false);

  useEffect(() => {
    if (!isAnalyzing) {
      setScanStepIndex(0);
      setProgressPct(0);
      return;
    }

    const stepInterval = setInterval(() => {
      setScanStepIndex((prev) => (prev + 1) % SCAN_MESSAGES.length);
    }, 1500);

    const progressInterval = setInterval(() => {
      setProgressPct((prev) => (prev < 92 ? prev + 4 : prev));
    }, 220);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [isAnalyzing]);

  const processFile = (file: File) => {
    setErrorMsg(null);
    setMissingKeyNotice(false);
    setResult(null);
    setIsDemoOutput(false);

    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please select an image file (JPEG, PNG, or WEBP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg("Image must be smaller than 10 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreviewUrl(dataUrl);
      setImageBase64(dataUrl);
      setMimeType(file.type || "image/jpeg");
    };
    reader.onerror = () => {
      setErrorMsg("Unable to read the selected image file.");
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleLoadQuickSample = async (src: string, note: string) => {
    setErrorMsg(null);
    setMissingKeyNotice(false);
    setResult(null);
    setIsDemoOutput(false);
    setItemNotes(note);
    try {
      const res = await fetch(src);
      const blob = await res.blob();
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setPreviewUrl(dataUrl);
        setImageBase64(dataUrl);
        setMimeType(blob.type || "image/jpeg");
      };
      reader.readAsDataURL(blob);
    } catch {
      setErrorMsg("Could not load sample preview image.");
    }
  };

  const handleRemoveImage = () => {
    setPreviewUrl(null);
    setImageBase64(null);
    setResult(null);
    setErrorMsg(null);
    setMissingKeyNotice(false);
    setIsDemoOutput(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAnalyze = async () => {
    if (!imageBase64) return;
    setIsAnalyzing(true);
    setErrorMsg(null);
    setMissingKeyNotice(false);
    setResult(null);
    setIsDemoOutput(false);
    setProgressPct(12);

    try {
      const response = await fetch("/api/analyze-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          itemNotes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.error === "AI_NOT_CONFIGURED" || data?.error === "API_KEY_ERROR") {
          setMissingKeyNotice(true);
        }
        setErrorMsg(data?.message || "Unable to analyze the image right now.");
        setIsAnalyzing(false);
        return;
      }

      if (data?.result) {
        setProgressPct(100);
        setResult(data.result);
        onItemAnalyzed(data.result.objectName, data.result.estimatedWeightKg || 0.2);
      } else {
        setErrorMsg("Unexpected response format from the analysis server.");
      }
    } catch {
      setErrorMsg("Network error while contacting the ReLife AI analysis service.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunSamplePreview = () => {
    setErrorMsg(null);
    setMissingKeyNotice(false);
    setIsDemoOutput(true);
    setResult(SAMPLE_DEMO_ANALYSIS);
  };

  return (
    <section
      id="studio"
      className="relative pt-32 pb-28 bg-[#F7F5EC] overflow-hidden min-h-[85vh]"
    >
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -top-24 -right-32 w-[520px] h-[520px] opacity-25"
      >
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
          <path
            d="M200,40 C290,45 360,115 355,205 C350,295 280,365 190,360 C100,355 40,280 45,190 C50,100 110,35 200,40 Z"
            stroke="#123B2F"
            strokeOpacity="0.25"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
        </svg>
      </motion.div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#123B2F] mb-3">
              AI Transformation Studio
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#092820] [text-wrap:balance]">
              Let&apos;s Give It a New Life.
            </h1>
          </div>
          <p className="text-base sm:text-lg text-[#092820]/75 leading-relaxed max-w-md">
            Upload a photo of any unused item and discover what it could become.
          </p>
        </motion.div>

        {aiConfigured === false && (
          <div className="mb-8 p-5 rounded-2xl bg-white border border-[#123B2F]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#123B2F] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#092820]">
                  Gemini Vision requires an API key in Settings &gt; Secrets
                </p>
                <p className="text-sm text-[#092820]/70 mt-0.5">
                  Configure <code className="font-mono text-xs bg-[#DCE8D7]/60 px-1.5 py-0.5 rounded">GEMINI_API_KEY</code> in the environment Secrets panel for live object recognition, or explore a sample blueprint below.
                </p>
              </div>
            </div>
            <motion.button
              {...subtleButtonMotion}
              type="button"
              onClick={handleRunSamplePreview}
              className="px-4 py-2 rounded-lg bg-[#123B2F] text-white text-xs font-semibold hover:bg-[#092820] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Preview Sample Analysis
            </motion.button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Upload & Preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-white rounded-3xl border border-[#092820]/10 p-6 sm:p-8 shadow-[0_20px_50px_rgba(9,40,32,0.06)]"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) processFile(file);
              }}
            />

            {!previewUrl ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                className={`group relative rounded-2xl border-2 border-dashed transition-all duration-200 p-8 text-center flex flex-col items-center justify-center min-h-[320px] ${
                  dragActive
                    ? "border-[#123B2F] bg-[#DCE8D7]/45 scale-[1.01]"
                    : "border-[#092820]/18 bg-[#F7F5EC]/65 hover:border-[#123B2F]/50 hover:bg-[#F7F5EC]"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.06, rotate: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="w-16 h-16 rounded-2xl bg-[#092820] text-[#C6F36B] flex items-center justify-center mb-5 shadow-lg"
                >
                  <Upload className="w-6 h-6" />
                </motion.div>
                <p className="font-display text-xl font-bold text-[#092820]">
                  Drop your item photo here
                </p>
                <p className="text-sm text-[#092820]/65 mt-1.5 max-w-xs leading-relaxed">
                  Bottles, jars, old clothes, cardboard boxes, tin cans, or worn household objects.
                </p>

                <motion.button
                  {...primaryButtonMotion}
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="group/btn relative overflow-hidden mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#092820] text-white text-sm font-semibold hover:bg-[#123B2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                  />
                  <ImagePlus className="relative z-10 w-4 h-4 text-[#C6F36B]" />
                  <span className="relative z-10">Browse Image</span>
                </motion.button>
                <p className="text-xs text-[#092820]/50 mt-3">
                  JPEG, PNG, or WEBP up to 10 MB
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden bg-[#092820] aspect-[4/3] border border-[#092820]/10">
                  <img
                    src={previewUrl}
                    alt="Uploaded item preview for AI transformation analysis"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />

                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-[#092820]/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, rgba(198,243,107,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,243,107,0.3) 1px, transparent 1px)",
                          backgroundSize: "28px 28px",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#C6F36B]/40 to-transparent border-b-2 border-[#C6F36B] animate-scanline"
                      />
                      <div className="relative z-10 flex flex-col items-center text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                          className="w-16 h-16 rounded-full border border-dashed border-[#C6F36B] flex items-center justify-center mb-3"
                        >
                          <ScanLine className="w-7 h-7 text-[#C6F36B]" />
                        </motion.div>
                        <p className="font-display text-base font-semibold text-white">
                          {SCAN_MESSAGES[scanStepIndex]}
                        </p>
                        <div className="w-52 h-1.5 bg-white/20 rounded-full overflow-hidden mt-4">
                          <div
                            className="h-full bg-[#C6F36B] transition-all duration-200"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                        <span className="mt-2 font-mono text-xs text-[#C6F36B] tabular-nums">
                          {progressPct}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3">
                  <motion.button
                    {...subtleButtonMotion}
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#092820]/15 text-xs font-semibold text-[#092820] hover:bg-[#DCE8D7]/45 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Replace Image</span>
                  </motion.button>
                  <motion.button
                    {...subtleButtonMotion}
                    type="button"
                    disabled={isAnalyzing}
                    onClick={handleRemoveImage}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#092820]/15 text-xs font-semibold text-[#092820]/75 hover:text-red-700 hover:border-red-200 hover:bg-red-50 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </motion.button>
                </div>
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="item-notes"
                  className="block text-xs font-semibold text-[#092820]/75 mb-1.5"
                >
                  Optional detail (room, style, or tools you own)
                </label>
                <input
                  id="item-notes"
                  type="text"
                  value={itemNotes}
                  onChange={(e) => setItemNotes(e.target.value)}
                  placeholder="e.g., Bedroom decor, no power drill available"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#092820]/15 bg-[#F7F5EC]/60 text-[#092820] placeholder:text-[#092820]/40 focus:outline-none focus:border-[#123B2F]"
                />
              </div>

              <motion.button
                {...primaryButtonMotion}
                type="button"
                disabled={!imageBase64 || isAnalyzing}
                onClick={handleAnalyze}
                className="group relative overflow-hidden w-full py-4 px-6 rounded-xl bg-[#092820] text-white font-semibold text-sm hover:bg-[#123B2F] hover:shadow-[0_12px_28px_rgba(9,40,32,0.18)] disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
                />
                <ScanLine className="relative z-10 w-4 h-4 text-[#C6F36B]" />
                <span className="relative z-10">
                  {isAnalyzing ? "Analyzing Item..." : "Analyze My Item"}
                </span>
              </motion.button>
            </div>

            <div className="mt-6 pt-5 border-t border-[#092820]/10">
              <p className="text-xs font-medium text-[#092820]/60 mb-2.5">
                Or load a studio reference item to test:
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_TEST_SAMPLES.map((sample) => (
                  <motion.button
                    {...subtleButtonMotion}
                    key={sample.label}
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() => handleLoadQuickSample(sample.src, sample.note)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#DCE8D7]/60 text-[#092820] hover:bg-[#C6F36B] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {sample.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {errorMsg && (
              <div className="mt-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-sm">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="font-medium">{errorMsg}</p>
                    {missingKeyNotice && (
                      <motion.button
                        {...subtleButtonMotion}
                        type="button"
                        onClick={handleRunSamplePreview}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B2F] underline underline-offset-2 hover:text-[#092820] cursor-pointer"
                      >
                        View Sample AI Output Blueprint
                      </motion.button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: AI Results Canvas */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-3xl border border-[#092820]/10 p-8 sm:p-10 flex flex-col justify-between min-h-[450px] shadow-[0_20px_50px_rgba(9,40,32,0.04)]"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#123B2F] mb-3">
                      Studio Capabilities
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#092820] [text-wrap:balance]">
                      Upload an item to generate 3 custom upcycling blueprints
                    </h2>
                    <p className="text-sm sm:text-base text-[#092820]/70 mt-3 leading-relaxed max-w-xl">
                      Every upload is analyzed directly from your photo—detecting the object type, primary material, and structural potential to recommend tailored DIY builds with safety precautions and environmental notes.
                    </p>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        {
                          title: "01. Material & Shape Detection",
                          desc: "Identifies glass, PET/HDPE plastics, denim, kraft cardboard, wood, or tin.",
                        },
                        {
                          title: "02. 3+ Tailored Concepts",
                          desc: "Balances quick 20-minute builds with rewarding weekend craft designs.",
                        },
                        {
                          title: "03. Materials & Safety Notes",
                          desc: "Lists household tools, protective steps, and edge-smoothing tips.",
                        },
                        {
                          title: "04. Interactive Build Mode",
                          desc: "Open any suggestion in the interactive checklist guide and track waste saved.",
                        },
                      ].map((card) => (
                        <motion.div
                          key={card.title}
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.18 }}
                          className="p-5 rounded-2xl bg-[#F7F5EC] border border-[#092820]/8 hover:border-[#123B2F]/30 transition-colors"
                        >
                          <p className="font-display text-sm font-bold text-[#092820]">
                            {card.title}
                          </p>
                          <p className="text-xs text-[#092820]/70 mt-1.5 leading-relaxed">
                            {card.desc}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#092820]/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#092820]/60">
                      Want to preview how results look before uploading?
                    </span>
                    <motion.button
                      {...subtleButtonMotion}
                      type="button"
                      onClick={handleRunSamplePreview}
                      className="px-4 py-2 rounded-xl bg-[#DCE8D7]/60 text-xs font-semibold text-[#123B2F] hover:bg-[#C6F36B] hover:text-[#092820] transition-colors cursor-pointer"
                    >
                      Load Sample Result
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="results-state"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="bg-[#092820] text-white rounded-3xl p-6 sm:p-8 shadow-xl">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#C6F36B] font-medium mb-2">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>
                            {isDemoOutput
                              ? "Sample Preview Blueprint"
                              : "Gemini AI Vision Analysis"}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{result.ideas.length} Transformations Generated</span>
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                          {result.objectName}
                        </h2>
                      </div>

                      <motion.button
                        {...subtleButtonMotion}
                        type="button"
                        onClick={() => onAskBuddy(result.objectName)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#C6F36B]" />
                        <span>Ask ReLife Buddy</span>
                      </motion.button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#DCE8D7]">
                      <span>
                        <strong className="text-white font-semibold">Material:</strong>{" "}
                        {result.material}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-xs tabular-nums">
                        Est. Mass: ~{result.estimatedWeightKg} kg
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-[#DCE8D7]/80 leading-relaxed">
                      {result.conditionSummary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {result.ideas.map((idea, index) => (
                      <motion.div
                        key={idea.id || index}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.3, delay: index * 0.08 }}
                        className="group bg-white rounded-3xl border border-[#092820]/10 p-6 sm:p-7 hover:border-[#123B2F]/40 hover:shadow-[0_18px_40px_rgba(9,40,32,0.08)] transition-all"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-1.5 max-w-xl">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#123B2F] font-medium">
                              <span className="font-mono tabular-nums">
                                0{index + 1}.
                              </span>
                              <span>{idea.difficulty}</span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {idea.estimatedTime}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                ~{idea.estimatedWasteSavedKg} kg est. avoided
                              </span>
                            </div>
                            <h3 className="font-display text-xl font-bold text-[#092820]">
                              {idea.title}
                            </h3>
                            <p className="text-sm text-[#092820]/75">{idea.tagline}</p>
                          </div>

                          <motion.button
                            {...primaryButtonMotion}
                            type="button"
                            onClick={() => onSelectIdeaForGuide(idea, result.objectName)}
                            className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C6F36B] text-[#092820] text-xs font-semibold hover:bg-[#d3f788] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Open Step-by-Step Guide</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </motion.button>
                        </div>

                        <div className="mt-5 pt-5 border-t border-[#092820]/8 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                          <div>
                            <p className="font-semibold text-[#092820] mb-2">
                              Required Materials
                            </p>
                            <ul className="space-y-1 text-[#092820]/75 list-disc list-inside">
                              {idea.requiredMaterials.slice(0, 5).map((mat, i) => (
                                <li key={i}>{mat}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <p className="font-semibold text-[#092820] flex items-center gap-1.5 mb-1">
                                <Leaf className="w-3.5 h-3.5 text-[#123B2F]" />
                                Environmental Benefit
                              </p>
                              <p className="text-[#092820]/75 leading-relaxed">
                                {idea.environmentalBenefit}
                              </p>
                            </div>
                            {idea.safetyPrecautions?.length > 0 && (
                              <div className="p-3 rounded-xl bg-[#F7F5EC] border border-[#092820]/10">
                                <p className="font-semibold text-[#092820] flex items-center gap-1.5 mb-1">
                                  <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
                                  Safety Note
                                </p>
                                <p className="text-[#092820]/75 leading-relaxed">
                                  {idea.safetyPrecautions[0]}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
