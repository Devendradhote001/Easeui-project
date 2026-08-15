export const TOOLTIP_STYLES = `
  /* ── enter / exit per side ──────────────────────────────────── */
  @keyframes tooltip-slide-in-top {
    from { opacity: 0; transform: translateY(6px) scale(0.95); }
    to   { opacity: 1; transform: translateY(0)   scale(1);    }
  }
  @keyframes tooltip-slide-out-top {
    from { opacity: 1; transform: translateY(0)   scale(1);    }
    to   { opacity: 0; transform: translateY(6px) scale(0.95); }
  }
  @keyframes tooltip-slide-in-bottom {
    from { opacity: 0; transform: translateY(-6px) scale(0.95); }
    to   { opacity: 1; transform: translateY(0)    scale(1);    }
  }
  @keyframes tooltip-slide-out-bottom {
    from { opacity: 1; transform: translateY(0)    scale(1);    }
    to   { opacity: 0; transform: translateY(-6px) scale(0.95); }
  }
  @keyframes tooltip-slide-in-left {
    from { opacity: 0; transform: translateX(6px) scale(0.95); }
    to   { opacity: 1; transform: translateX(0)   scale(1);    }
  }
  @keyframes tooltip-slide-out-left {
    from { opacity: 1; transform: translateX(0)   scale(1);    }
    to   { opacity: 0; transform: translateX(6px) scale(0.95); }
  }
  @keyframes tooltip-slide-in-right {
    from { opacity: 0; transform: translateX(-6px) scale(0.95); }
    to   { opacity: 1; transform: translateX(0)    scale(1);    }
  }
  @keyframes tooltip-slide-out-right {
    from { opacity: 1; transform: translateX(0)    scale(1);    }
    to   { opacity: 0; transform: translateX(-6px) scale(0.95); }
  }

  /* ── fade ───────────────────────────────────────────────────── */
  @keyframes tooltip-fade-in  { from { opacity: 0; } to { opacity: 1; } }
  @keyframes tooltip-fade-out { from { opacity: 1; } to { opacity: 0; } }

  /* ── scale ──────────────────────────────────────────────────── */
  @keyframes tooltip-scale-in  { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
  @keyframes tooltip-scale-out { from { opacity: 1; transform: scale(1);   } to { opacity: 0; transform: scale(0.8); } }

  /* ── bounce ─────────────────────────────────────────────────── */
  @keyframes tooltip-bounce-in {
    0%   { opacity: 0; transform: scale(0.6); }
    60%  { opacity: 1; transform: scale(1.08); }
    80%  { transform: scale(0.96); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes tooltip-bounce-out {
    from { opacity: 1; transform: scale(1);   }
    to   { opacity: 0; transform: scale(0.6); }
  }

  /* ── slide (direction-aware) ─────────────────────────────────── */
  .tooltip-slide[data-state="delayed-open"][data-side="top"]    { animation: tooltip-slide-in-top    0.2s cubic-bezier(0.16,1,0.3,1) forwards; }
  .tooltip-slide[data-state="delayed-open"][data-side="bottom"] { animation: tooltip-slide-in-bottom 0.2s cubic-bezier(0.16,1,0.3,1) forwards; }
  .tooltip-slide[data-state="delayed-open"][data-side="left"]   { animation: tooltip-slide-in-left   0.2s cubic-bezier(0.16,1,0.3,1) forwards; }
  .tooltip-slide[data-state="delayed-open"][data-side="right"]  { animation: tooltip-slide-in-right  0.2s cubic-bezier(0.16,1,0.3,1) forwards; }
  .tooltip-slide[data-state="closed"][data-side="top"]    { animation: tooltip-slide-out-top    0.15s ease-in forwards; }
  .tooltip-slide[data-state="closed"][data-side="bottom"] { animation: tooltip-slide-out-bottom 0.15s ease-in forwards; }
  .tooltip-slide[data-state="closed"][data-side="left"]   { animation: tooltip-slide-out-left   0.15s ease-in forwards; }
  .tooltip-slide[data-state="closed"][data-side="right"]  { animation: tooltip-slide-out-right  0.15s ease-in forwards; }

  /* ── fade ───────────────────────────────────────────────────── */
  .tooltip-fade[data-state="delayed-open"] { animation: tooltip-fade-in  0.2s ease forwards; }
  .tooltip-fade[data-state="closed"]       { animation: tooltip-fade-out 0.15s ease forwards; }

  /* ── scale ──────────────────────────────────────────────────── */
  .tooltip-scale[data-state="delayed-open"] { animation: tooltip-scale-in  0.2s cubic-bezier(0.34,1.56,0.64,1) forwards; }
  .tooltip-scale[data-state="closed"]       { animation: tooltip-scale-out 0.15s ease-in forwards; }

  /* ── bounce ─────────────────────────────────────────────────── */
  .tooltip-bounce[data-state="delayed-open"] { animation: tooltip-bounce-in  0.35s cubic-bezier(0.34,1.56,0.64,1) forwards; }
  .tooltip-bounce[data-state="closed"]       { animation: tooltip-bounce-out 0.15s ease-in forwards; }
`;