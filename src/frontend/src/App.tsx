import { Toaster } from "@/components/ui/sonner";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { generateAIResponse } from "./data/aiEngine";
import { BLOCKS, CATEGORIES, type CategoryId } from "./data/blocks";

type Theme = "dark" | "neon" | "colorful";

let msgIdCounter = 0;

interface ChatMessage {
  id: number;
  sender: "user" | "ai";
  text: string;
}

const PASSCODE = "ziplines2934";

export default function App() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const isNeon = theme === "neon";
  const isColorful = theme === "colorful";

  const filteredBlocks = useMemo(() => {
    return BLOCKS.filter((b) => {
      const matchCat =
        activeCategory === "all" || b.category === activeCategory;
      const term = searchTerm.toLowerCase();
      const matchSearch =
        !term ||
        b.name.toLowerCase().includes(term) ||
        b.desc.toLowerCase().includes(term) ||
        b.category.toLowerCase().includes(term);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchTerm]);

  const pageTitle =
    activeCategory === "all" ? "All Blocks" : `${activeCategory} Blocks`;

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional scroll on messages
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chatMessages, aiLoading]);

  const openAI = () => {
    setAiOpen(true);
    if (chatMessages.length === 0) {
      setChatMessages([
        {
          id: ++msgIdCounter,
          sender: "ai",
          text: "Hey! Tell me what you want to build in PatchWorld VR today. A musical instrument? A game? A crazy visual effect? Anything goes — I know every block.",
        },
      ]);
    }
  };

  const sendToAI = () => {
    const text = aiInput.trim();
    if (!text || aiLoading) return;
    setChatMessages((prev) => [
      ...prev,
      { id: ++msgIdCounter, sender: "user", text },
    ]);
    setAiInput("");
    setAiLoading(true);
    setTimeout(
      () => {
        const response = generateAIResponse(text, BLOCKS);
        setChatMessages((prev) => [
          ...prev,
          { id: ++msgIdCounter, sender: "ai", text: response },
        ]);
        setAiLoading(false);
      },
      800 + Math.random() * 300,
    );
  };

  const checkPasscode = () => {
    const code = window.prompt("Enter edit passcode:");
    if (code === PASSCODE) {
      toast.success(
        "Edit mode unlocked! You can now expand the block database.",
      );
    } else if (code !== null) {
      toast.error("Incorrect passcode.");
    }
  };

  // Root background styles per theme
  const rootStyle: React.CSSProperties = isNeon
    ? { background: "#050505", color: "#e0ffe8" }
    : isColorful
      ? {
          background:
            "linear-gradient(145deg, #1a0035 0%, #08001f 45%, #001030 100%)",
          color: "white",
        }
      : {};

  // Navbar border color
  const navBorderColor = isNeon
    ? "rgba(0, 255, 157, 0.25)"
    : isColorful
      ? "rgba(192, 38, 211, 0.3)"
      : "rgba(6, 78, 59, 0.4)";

  // Sidebar bg
  const sidebarBg = isNeon
    ? "#0a0a0a"
    : isColorful
      ? "rgba(0,0,0,0.35)"
      : "#18181b";
  const sidebarBorderColor = isNeon
    ? "rgba(0, 255, 157, 0.12)"
    : isColorful
      ? "rgba(192, 38, 211, 0.2)"
      : "rgba(39,39,42,1)";

  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{ ...rootStyle, fontFamily: "Inter, system-ui, sans-serif" }}
    >
      {/* ====== NAVBAR ====== */}
      <nav
        className="sticky top-0 z-50 backdrop-blur-xl"
        style={{
          background: isNeon
            ? "rgba(0,0,0,0.92)"
            : isColorful
              ? "rgba(0,0,0,0.6)"
              : "rgba(0,0,0,0.85)",
          borderBottom: `1px solid ${navBorderColor}`,
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{
                background: isNeon
                  ? "linear-gradient(135deg, #00ff9d, #00ccff)"
                  : isColorful
                    ? "linear-gradient(135deg, #c026d3, #06b6d4)"
                    : "linear-gradient(135deg, #34d399, #22d3ee, #a855f7)",
                boxShadow: isNeon ? "0 0 16px #00ff9d55" : "none",
              }}
            >
              🌍
            </div>
            <div>
              <h1
                className="font-bold tracking-tight leading-none"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "1.3rem",
                  color: isNeon ? "#00ff9d" : "white",
                  ...(isNeon ? { textShadow: "0 0 16px #00ff9d66" } : {}),
                }}
              >
                PatchWorld VR
              </h1>
              <p
                className="text-xs leading-none mt-0.5"
                style={{
                  color: isNeon
                    ? "#00ccff"
                    : isColorful
                      ? "#e879f9"
                      : "#34d399",
                  ...(isNeon ? { textShadow: "0 0 8px #00ccff66" } : {}),
                }}
              >
                AI Builder • March 2026 Edition
              </p>
            </div>
          </div>

          {/* Theme switcher */}
          <div
            className="flex gap-1 rounded-full p-1"
            style={{
              background: isNeon
                ? "rgba(0, 255, 157, 0.06)"
                : isColorful
                  ? "rgba(255,255,255,0.07)"
                  : "#27272a",
              border: isNeon
                ? "1px solid rgba(0, 255, 157, 0.2)"
                : isColorful
                  ? "1px solid rgba(192, 38, 211, 0.25)"
                  : "none",
            }}
          >
            {(["dark", "neon", "colorful"] as Theme[]).map((t) => {
              const active = theme === t;
              const labels: Record<Theme, string> = {
                dark: "Dark",
                neon: "Neon",
                colorful: "Colorful",
              };
              return (
                <button
                  type="button"
                  key={t}
                  onClick={() => setTheme(t)}
                  className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300"
                  style={{
                    background: active
                      ? t === "neon"
                        ? "#00ff9d"
                        : t === "colorful"
                          ? "linear-gradient(135deg, #c026d3, #06b6d4)"
                          : "white"
                      : "transparent",
                    color: active
                      ? t === "neon"
                        ? "#000"
                        : t === "colorful"
                          ? "white"
                          : "#000"
                      : isNeon
                        ? "#00ff9d"
                        : "rgba(255,255,255,0.6)",
                    boxShadow:
                      active && t === "neon" ? "0 0 12px #00ff9d55" : "none",
                  }}
                  data-ocid="theme.toggle"
                >
                  {labels[t]}
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="https://wiki.patchxr.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm transition-opacity hover:opacity-100"
              style={{
                opacity: 0.6,
                color: isNeon ? "#00ccff" : isColorful ? "#c4b5fd" : "white",
              }}
              data-ocid="nav.wiki.link"
            >
              <i className="fa-solid fa-book" />
              Wiki
            </a>
            <button
              type="button"
              onClick={checkPasscode}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all"
              style={{
                background: isNeon
                  ? "rgba(0, 255, 157, 0.08)"
                  : isColorful
                    ? "rgba(255,255,255,0.08)"
                    : "#27272a",
                border: isNeon
                  ? "1px solid rgba(0, 255, 157, 0.2)"
                  : isColorful
                    ? "1px solid rgba(192, 38, 211, 0.3)"
                    : "none",
                color: isNeon ? "#00ff9d" : "white",
              }}
              data-ocid="nav.edit_mode.button"
            >
              <i className="fa-solid fa-lock" />
              Edit Mode
            </button>
          </div>
        </div>
      </nav>

      {/* ====== BODY ====== */}
      <div className="flex" style={{ height: "calc(100vh - 65px)" }}>
        {/* ---- SIDEBAR ---- */}
        <aside
          className="w-72 shrink-0 p-5 overflow-y-auto scrollbar-thin"
          style={{
            background: sidebarBg,
            borderRight: `1px solid ${sidebarBorderColor}`,
          }}
        >
          <h2
            className="text-xs font-bold mb-5 flex items-center gap-2 uppercase tracking-widest"
            style={{
              color: isNeon
                ? "#00ff9d"
                : isColorful
                  ? "#c4b5fd"
                  : "rgba(255,255,255,0.35)",
            }}
          >
            <i className="fa-solid fa-cubes" />
            Block Categories
          </h2>

          <div className="space-y-0.5">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="w-full px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 text-left"
                  style={{
                    background: isActive
                      ? isNeon
                        ? "rgba(0, 255, 157, 0.12)"
                        : isColorful
                          ? "rgba(192, 38, 211, 0.2)"
                          : "rgba(6, 78, 59, 0.5)"
                      : "transparent",
                    border: isActive
                      ? isNeon
                        ? "1px solid rgba(0, 255, 157, 0.25)"
                        : isColorful
                          ? "1px solid rgba(192, 38, 211, 0.3)"
                          : "1px solid rgba(6, 78, 59, 0.4)"
                      : "1px solid transparent",
                    boxShadow:
                      isActive && isNeon
                        ? "0 0 10px rgba(0, 255, 157, 0.1)"
                        : "none",
                  }}
                  data-ocid={`sidebar.${cat.id}.tab`}
                >
                  <i
                    className={`fa-solid ${cat.icon} ${cat.color} text-base w-5 text-center`}
                    style={
                      isNeon && isActive
                        ? { filter: "drop-shadow(0 0 4px currentColor)" }
                        : {}
                    }
                  />
                  <span
                    className="font-medium text-sm flex items-center gap-2"
                    style={{ color: isNeon && isActive ? "#00ff9d" : "white" }}
                  >
                    {cat.label}
                    {"badge" in cat && (
                      <span className="text-xs bg-red-500 text-white px-1.5 py-px rounded-full font-normal">
                        {cat.badge}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="mt-8 text-xs leading-relaxed"
            style={{ color: isNeon ? "#00ff9d44" : "rgba(255,255,255,0.3)" }}
          >
            All {BLOCKS.length} blocks from the official{" "}
            <a
              href="https://wiki.patchxr.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{
                color: isNeon
                  ? "#00ff9d99"
                  : isColorful
                    ? "#c4b5fd"
                    : "#34d399",
              }}
            >
              PatchWorld Wiki
            </a>{" "}
            (March 2026).
            <br />
            <br />
            Hit the wand button — the AI knows every block.
          </div>
        </aside>

        {/* ---- MAIN ---- */}
        <main className="flex-1 p-8 overflow-y-auto scrollbar-thin">
          <div className="max-w-screen-2xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-end mb-8 gap-6 flex-wrap">
              <div>
                <h1
                  className="font-bold tracking-tight leading-none"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(2rem, 4vw, 3.5rem)",
                    color: isNeon ? "#00ff9d" : "white",
                    ...(isNeon
                      ? { textShadow: "0 0 40px #00ff9d55, 0 0 80px #00ff9d22" }
                      : isColorful
                        ? {
                            background:
                              "linear-gradient(90deg, #e879f9, #67e8f9)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }
                        : {}),
                  }}
                >
                  {pageTitle}
                </h1>
                <p
                  className="text-base mt-2"
                  style={{
                    color: isNeon ? "#00ccff66" : "rgba(255,255,255,0.35)",
                  }}
                >
                  {filteredBlocks.length} block
                  {filteredBlocks.length !== 1 ? "s" : ""} • Ask AI to build
                  anything
                </p>
              </div>

              <div className="relative w-72 shrink-0">
                <i
                  className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-sm"
                  style={{
                    color: isNeon ? "#00ff9d55" : "rgba(255,255,255,0.25)",
                  }}
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search 220+ blocks..."
                  className="w-full rounded-2xl pl-10 pr-5 py-3 text-sm outline-none transition-all"
                  style={{
                    background: isNeon
                      ? "rgba(0,255,157,0.04)"
                      : isColorful
                        ? "rgba(255,255,255,0.06)"
                        : "#27272a",
                    border: isNeon
                      ? "1px solid rgba(0, 255, 157, 0.2)"
                      : isColorful
                        ? "1px solid rgba(192, 38, 211, 0.25)"
                        : "1px solid rgba(63,63,70,1)",
                    color: isNeon ? "#00ff9d" : "white",
                  }}
                  data-ocid="blocks.search_input"
                />
              </div>
            </div>

            {/* Grid */}
            {filteredBlocks.length === 0 ? (
              <div
                className="text-center py-20"
                style={{
                  color: isNeon ? "#00ff9d44" : "rgba(255,255,255,0.25)",
                }}
                data-ocid="blocks.empty_state"
              >
                <i className="fa-solid fa-magnifying-glass text-4xl mb-4 block" />
                <p className="text-base">No blocks found for "{searchTerm}"</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredBlocks.map((block, i) => (
                  <motion.div
                    key={block.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: Math.min(i * 0.015, 0.25),
                      duration: 0.25,
                    }}
                    className="rounded-2xl p-5 cursor-default transition-all duration-300 hover:-translate-y-2"
                    style={{
                      background: isNeon
                        ? "rgba(0, 255, 157, 0.03)"
                        : isColorful
                          ? "rgba(255,255,255,0.04)"
                          : "#18181b",
                      border: isNeon
                        ? "1px solid rgba(0, 255, 157, 0.1)"
                        : isColorful
                          ? "1px solid rgba(192, 38, 211, 0.15)"
                          : "1px solid #27272a",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.border = isNeon
                        ? "1px solid rgba(0, 255, 157, 0.35)"
                        : isColorful
                          ? "1px solid rgba(192, 38, 211, 0.45)"
                          : "1px solid rgba(6, 78, 59, 0.7)";
                      el.style.boxShadow = isNeon
                        ? "0 0 24px rgba(0, 255, 157, 0.08), 0 20px 40px rgba(0,0,0,0.5)"
                        : isColorful
                          ? "0 0 24px rgba(192, 38, 211, 0.12), 0 20px 40px rgba(0,0,0,0.4)"
                          : "0 20px 40px rgba(0,0,0,0.5)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.border = isNeon
                        ? "1px solid rgba(0, 255, 157, 0.1)"
                        : isColorful
                          ? "1px solid rgba(192, 38, 211, 0.15)"
                          : "1px solid #27272a";
                      el.style.boxShadow = "none";
                    }}
                    data-ocid={`blocks.item.${i + 1}`}
                  >
                    <div className="flex justify-between items-start gap-2 mb-2.5">
                      <div
                        className="font-semibold text-sm leading-snug"
                        style={{ color: isNeon ? "#00ff9d" : "white" }}
                      >
                        {block.name}
                      </div>
                      {block.advanced ? (
                        <span
                          className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full"
                          style={{
                            color: isNeon ? "#ff66cc" : "#fbbf24",
                            background: isNeon
                              ? "rgba(255, 102, 204, 0.1)"
                              : "rgba(120,53,15,0.5)",
                            border: isNeon
                              ? "1px solid rgba(255, 102, 204, 0.25)"
                              : "1px solid rgba(120,53,15,0.7)",
                          }}
                        >
                          ADV
                        </span>
                      ) : (
                        <span
                          className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full"
                          style={{
                            color: isNeon
                              ? "#00ff9d"
                              : isColorful
                                ? "#67e8f9"
                                : "#34d399",
                            background: isNeon
                              ? "rgba(0, 255, 157, 0.08)"
                              : isColorful
                                ? "rgba(8, 145, 178, 0.2)"
                                : "rgba(6, 78, 59, 0.5)",
                            border: isNeon
                              ? "1px solid rgba(0, 255, 157, 0.2)"
                              : isColorful
                                ? "1px solid rgba(8, 145, 178, 0.3)"
                                : "1px solid rgba(6, 78, 59, 0.6)",
                          }}
                        >
                          BASIC
                        </span>
                      )}
                    </div>
                    <p
                      className="text-xs leading-relaxed mb-3"
                      style={{
                        color: isNeon
                          ? "rgba(0,255,157,0.45)"
                          : "rgba(255,255,255,0.4)",
                      }}
                    >
                      {block.desc}
                    </p>
                    <div
                      className="text-xs uppercase tracking-widest font-medium"
                      style={{
                        color: isNeon
                          ? "rgba(0,204,255,0.4)"
                          : isColorful
                            ? "rgba(196,181,253,0.4)"
                            : "rgba(255,255,255,0.2)",
                      }}
                    >
                      {block.category}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Footer */}
            <div
              className="mt-12 pb-4 text-center text-xs"
              style={{ color: "rgba(255,255,255,0.2)" }}
            >
              &copy; {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-80 transition-opacity"
              >
                Built with love using caffeine.ai
              </a>
            </div>
          </div>
        </main>
      </div>

      {/* ====== FLOATING AI BUTTON ====== */}
      <button
        type="button"
        onClick={openAI}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl z-50 hover:scale-110 active:scale-95"
        style={{
          background: isNeon
            ? "linear-gradient(135deg, #00ff9d, #00ccff)"
            : isColorful
              ? "linear-gradient(135deg, #e879f9, #67e8f9)"
              : "linear-gradient(135deg, #34d399, #22d3ee)",
          color: isNeon ? "#000" : "white",
          animation: isNeon
            ? "ai-pulse-neon 2s infinite"
            : "ai-pulse 2s infinite",
          transition: "transform 0.15s ease",
        }}
        data-ocid="ai.open_modal_button"
      >
        <i className="fa-solid fa-wand-magic-sparkles" />
      </button>

      {/* ====== AI MODAL ====== */}
      <AnimatePresence>
        {aiOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 flex items-center justify-center z-[100] px-4"
            style={{ background: "rgba(0,0,0,0.88)" }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setAiOpen(false);
            }}
            data-ocid="ai.modal"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ type: "spring", damping: 22, stiffness: 320 }}
              className="w-full max-w-2xl rounded-3xl overflow-hidden"
              style={{
                background: isNeon
                  ? "#070707"
                  : isColorful
                    ? "#0d0520"
                    : "#18181b",
                border: isNeon
                  ? "1px solid rgba(0, 255, 157, 0.2)"
                  : isColorful
                    ? "1px solid rgba(192, 38, 211, 0.25)"
                    : "1px solid rgba(255,255,255,0.06)",
                boxShadow: isNeon
                  ? "0 0 60px rgba(0, 255, 157, 0.1), 0 32px 64px rgba(0,0,0,0.8)"
                  : "0 32px 64px rgba(0,0,0,0.8)",
              }}
            >
              {/* Header */}
              <div
                className="px-7 py-5 flex justify-between items-center"
                style={{
                  background: isNeon
                    ? "linear-gradient(90deg, rgba(0,255,157,0.12), rgba(0,204,255,0.08))"
                    : isColorful
                      ? "linear-gradient(90deg, #7e22ce, #0891b2)"
                      : "linear-gradient(90deg, #059669, #0891b2)",
                  borderBottom: isNeon
                    ? "1px solid rgba(0, 255, 157, 0.15)"
                    : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="flex items-center gap-4">
                  <i
                    className="fa-solid fa-wand-magic-sparkles text-2xl"
                    style={{
                      color: isNeon ? "#00ff9d" : "white",
                      ...(isNeon
                        ? { filter: "drop-shadow(0 0 8px #00ff9d)" }
                        : {}),
                    }}
                  />
                  <div>
                    <div
                      className="font-bold text-xl"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        color: isNeon ? "#00ff9d" : "white",
                        ...(isNeon ? { textShadow: "0 0 12px #00ff9d66" } : {}),
                      }}
                    >
                      AI Make Anything
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{
                        color: isNeon ? "#00ccff" : "rgba(255,255,255,0.65)",
                      }}
                    >
                      Describe your creation — get exact blocks &amp; patching
                      steps
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAiOpen(false)}
                  className="text-3xl leading-none transition-opacity hover:opacity-80"
                  style={{ opacity: 0.4, color: isNeon ? "#00ff9d" : "white" }}
                  data-ocid="ai.close_button"
                >
                  &times;
                </button>
              </div>

              {/* Chat */}
              <div
                ref={chatRef}
                className="h-96 p-5 overflow-y-auto space-y-3 scrollbar-thin"
                style={{ background: isNeon ? "#050505" : "rgba(0,0,0,0.5)" }}
              >
                {chatMessages.map((msg, i) => (
                  <div
                    key={msg.id}
                    className={
                      msg.sender === "user" ? "text-right" : "text-left"
                    }
                    data-ocid={`ai.item.${i + 1}`}
                  >
                    <div
                      className="inline-block max-w-[85%] rounded-2xl px-5 py-3.5 text-sm text-left leading-relaxed"
                      style={{
                        background:
                          msg.sender === "user"
                            ? isNeon
                              ? "linear-gradient(135deg, #00ff9d, #00ccff)"
                              : isColorful
                                ? "linear-gradient(135deg, #9333ea, #0891b2)"
                                : "linear-gradient(135deg, #059669, #0891b2)"
                            : isNeon
                              ? "rgba(0, 255, 157, 0.05)"
                              : "rgba(255, 255, 255, 0.05)",
                        color:
                          msg.sender === "user"
                            ? isNeon
                              ? "#000"
                              : "white"
                            : isNeon
                              ? "#00ff9d"
                              : "rgba(255,255,255,0.85)",
                        border:
                          msg.sender === "ai"
                            ? isNeon
                              ? "1px solid rgba(0, 255, 157, 0.1)"
                              : "1px solid rgba(255,255,255,0.06)"
                            : "none",
                      }}
                      // biome-ignore lint/security/noDangerouslySetInnerHtml: controlled AI HTML
                      dangerouslySetInnerHTML={{ __html: msg.text }}
                    />
                  </div>
                ))}
                {aiLoading && (
                  <div className="text-left" data-ocid="ai.loading_state">
                    <div
                      className="inline-block rounded-2xl px-5 py-3.5 text-sm"
                      style={{
                        background: isNeon
                          ? "rgba(0,255,157,0.04)"
                          : "rgba(255,255,255,0.04)",
                        border: isNeon
                          ? "1px solid rgba(0,255,157,0.1)"
                          : "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <span
                        className="italic text-xs"
                        style={{
                          color: isNeon
                            ? "rgba(0,255,157,0.5)"
                            : "rgba(255,255,255,0.35)",
                        }}
                      >
                        Crafting your patch…
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div
                className="p-4 flex gap-3"
                style={{
                  background: isNeon
                    ? "#070707"
                    : isColorful
                      ? "rgba(0,0,0,0.5)"
                      : "#18181b",
                  borderTop: isNeon
                    ? "1px solid rgba(0, 255, 157, 0.1)"
                    : "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendToAI();
                  }}
                  placeholder="Build a flying drum machine..."
                  className="flex-1 rounded-xl px-5 py-3.5 text-sm outline-none"
                  style={{
                    background: isNeon
                      ? "rgba(0,255,157,0.04)"
                      : "rgba(255,255,255,0.05)",
                    border: isNeon
                      ? "1px solid rgba(0, 255, 157, 0.15)"
                      : "1px solid rgba(255,255,255,0.07)",
                    color: isNeon ? "#00ff9d" : "white",
                  }}
                  data-ocid="ai.input"
                />
                <button
                  type="button"
                  onClick={sendToAI}
                  disabled={aiLoading || !aiInput.trim()}
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all disabled:opacity-30 hover:scale-105 active:scale-95"
                  style={{
                    background: isNeon
                      ? "linear-gradient(135deg, #00ff9d, #00ccff)"
                      : isColorful
                        ? "linear-gradient(135deg, #c026d3, #0891b2)"
                        : "linear-gradient(135deg, #059669, #0891b2)",
                    color: isNeon ? "#000" : "white",
                  }}
                  data-ocid="ai.submit_button"
                >
                  →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Toaster richColors />
    </div>
  );
}
