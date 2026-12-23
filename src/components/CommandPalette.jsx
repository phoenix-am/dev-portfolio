import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useHasExperience } from "../context/PortfolioContext";

const ACTIONS = [
  { label: "Home / Top", type: "route", target: "/" },
  { label: "About & Expertise", type: "hash", target: "/#about" },
  { label: "Career Experience", type: "hash", target: "/#experience" },
  { label: "Selected Projects", type: "hash", target: "/#work" },
  { label: "Editorial Blog Archive", type: "route", target: "/blogs" },
  { label: "Initiate Contact", type: "hash", target: "/#contact" },
  { label: "Toggle Light / Dark Theme", type: "theme" },
];

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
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
    const actions = ACTIONS.filter((a) => a.target !== "/#experience" || hasExperience);
    if (!query.trim()) return actions;
    const q = query.toLowerCase();
    return actions.filter((a) => a.label.toLowerCase().includes(q));
  }, [query, hasExperience]);

  const execute = (action) => {
    setOpen(false);
    setQuery("");
    if (action.type === "theme") {
      toggleTheme();
    } else if (action.type === "route") {
      navigate(action.target);
    } else if (action.type === "hash") {
      window.location.href = action.target;
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-28 px-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-surface-base rounded-sm shadow-modal border border-primary/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-primary/10 flex items-center gap-3">
          <span className="font-mono text-xs text-primary font-bold">⌘K</span>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open blogs, or toggle theme..."
            className="w-full bg-transparent text-text-primary outline-none text-sm font-body"
          />
          <button
            onClick={() => setOpen(false)}
            className="text-xs font-mono text-text-secondary hover:text-primary"
          >
            ESC
          </button>
        </div>
        <div className="p-2 max-h-80 overflow-y-auto">
          {filtered.map((action) => (
            <button
              key={action.label}
              onClick={() => execute(action)}
              className="w-full text-left px-4 py-3 rounded-sm hover:bg-surface-card text-text-primary text-sm font-body flex items-center justify-between transition-colors"
            >
              <span>{action.label}</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-primary/70">
                {action.type}
              </span>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-text-secondary text-sm py-6">No matching commands</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
