import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useHasExperience } from "../context/PortfolioContext";
import { useGoToSection } from "../utils/useGoToSection";

const ACTIONS = [
  { label: "Home", kind: "Page", path: "/" },
  { label: "Work", kind: "Section", section: "work" },
  { label: "About", kind: "Section", section: "about" },
  { label: "Experience", kind: "Section", section: "experience" },
  { label: "Writing", kind: "Page", path: "/blogs" },
  { label: "Contact", kind: "Section", section: "contact" },
  { label: "Switch light or dark mode", kind: "Setting", theme: true },
];

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const goToSection = useGoToSection();
  const { toggleTheme } = useTheme();
  const hasExperience = useHasExperience();

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const openListener = () => setOpen(true);
    window.addEventListener("keydown", handler);
    window.addEventListener("open-command-palette", openListener);
    return () => {
      window.removeEventListener("keydown", handler);
      window.removeEventListener("open-command-palette", openListener);
    };
  }, []);

  const filtered = useMemo(() => {
    const actions = ACTIONS.filter((a) => a.section !== "experience" || hasExperience);
    if (!query.trim()) return actions;
    const q = query.toLowerCase();
    return actions.filter((a) => a.label.toLowerCase().includes(q));
  }, [query, hasExperience]);

  const execute = (action) => {
    setOpen(false);
    setQuery("");
    if (action.theme) toggleTheme();
    else if (action.path) navigate(action.path);
    else goToSection(action.section);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/50 flex items-start justify-center pt-28 px-4"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-label="Search or jump to"
        className="w-full max-w-lg bg-surface-card rounded-lg shadow-modal border border-line overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 border-b border-line flex items-center gap-3">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && filtered[0] && execute(filtered[0])}
            placeholder="Search or jump to"
            aria-label="Search or jump to"
            className="w-full h-14 bg-transparent text-text-primary placeholder:text-text-secondary outline-none focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="min-h-[44px] text-sm text-text-secondary hover:text-primary"
          >
            Close
          </button>
        </div>
        <div className="p-2 max-h-80 overflow-y-auto">
          {filtered.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => execute(action)}
              className="w-full min-h-[44px] text-left px-3 rounded-lg hover:bg-accent hover:text-accent-on flex items-center justify-between transition-colors"
            >
              <span>{action.label}</span>
              <span className="text-sm opacity-70">{action.kind}</span>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-text-secondary py-6">Nothing matches that.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
