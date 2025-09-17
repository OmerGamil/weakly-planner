import React, { useEffect, useRef, useState } from "react";

/* Actions in one place — add more later */
const ACTIONS = [
  { id: "profile", label: "Profile & Settings", icon: UserIcon },
  { id: "rate",    label: "Rate This Week",     icon: StarIcon },
  { id: "week",    label: "Week View",          icon: CalendarIcon },
  { id: "notes",   label: "Weekly Notes",       icon: NoteIcon },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);  // desktop-only
  const rootRef = useRef(null);

  // Close desktop menu on outside click / Esc
  useEffect(() => {
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    const onKey  = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); window.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <div ref={rootRef} className="relative">
      {/* ===== DESKTOP (md↑): top pill + toggled list ===== */}
      <header className="hidden md:flex sticky top-3 z-40 w-full justify-center px-4">
        <div className="flex h-12 w-full max-w-lg items-center justify-between rounded-full
                        bg-gradient-to-br from-white/70 to-white/35 backdrop-blur-xl
                        shadow-[0_8px_30px_rgba(0,0,0,0.10)] px-2">
          {/* left blue logo placeholder */}
          <button aria-label="Logo" className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-md" />
          {/* burger ⇄ X */}
          <Burger open={open} onClick={() => setOpen(v => !v)} />
        </div>
      </header>

      {/* desktop actions bar (same width as nav) */}
      <div className="relative mt-10 hidden w-full justify-center px-4 md:flex">
        <div className={[
          "w-full max-w-lg rounded-full px-4 py-3",
          "bg-gradient-to-br from-white/70 to-white/35 backdrop-blur-xl",
          "shadow-[0_10px_35px_rgba(0,0,0,0.10)]",
          "flex items-center justify-between transition-all duration-300 origin-top",
          open ? "opacity-100 scale-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-2 scale-95",
        ].join(" ")}>
          {ACTIONS.map(({ id, label, icon: Icon }) => (
            <BlueBtn key={id} ariaLabel={label}><Icon/></BlueBtn>
          ))}
        </div>
      </div>

      {/* ===== MOBILE/TABLET (≤md): fixed bottom glass dock (no FAB) ===== */}
      <MobileBottomDock actions={ACTIONS} />
    </div>
  );
}

/* ---------- pieces ---------- */
function Burger({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className="relative grid h-9 w-9 place-items-center rounded-full bg-white/60 hover:bg-white/75 backdrop-blur shadow transition"
    >
      <span className={`absolute h-[2px] w-5 bg-black transition-all duration-200 ${open ? "translate-y-0 rotate-45" : "-translate-y-2"}`}/>
      <span className={`absolute h-[2px] w-5 bg-black transition-all duration-200 ${open ? "opacity-0" : "opacity-100"}`}/>
      <span className={`absolute h-[2px] w-5 bg-black transition-all duration-200 ${open ? "translate-y-0 -rotate-45" : "translate-y-2"}`}/>
    </button>
  );
}

/** Bottom glass dock with the action buttons laid out horizontally (≤md) */
function MobileBottomDock({ actions }) {
  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-50"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}
    >
      <div className="mx-auto w-full max-w-md px-4">
        <div className="rounded-full bg-gradient-to-br from-white/70 to-white/35 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.10)] px-4 py-3 flex items-center justify-between">
          {actions.map(({ id, label, icon: Icon }) => (
            <BlueBtn key={id} ariaLabel={label}><Icon/></BlueBtn>
          ))}
        </div>
      </div>
    </div>
  );
}

function BlueBtn({ children, ariaLabel = "" }) {
  return (
    <button
      aria-label={ariaLabel}
      className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md active:scale-95 transition"
    >
      <span className="sr-only">{ariaLabel}</span>
      {children}
    </button>
  );
}

/* ====== ICONS ====== */

/* nicer user: head + shoulders (stroked, clean) */
function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="3" />
      <path d="M6 20c0-3.3 3-6 6-6s6 2.7 6 6" />
    </svg>
  );
}

/* star (rating) — keep simple, filled for legibility */
function StarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* 5-point star with rounded joins */}
      <path d="M12 3.2 14.6 8.5l5.9.9-4.3 4.2 1 5.9L12 16.9 6.8 19.5l1-5.9-4.3-4.2 5.9-.9L12 3.2z" />
    </svg>
  );
}

/* proper calendar: rings + header + grid */
function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* outer */}
      <rect x="3" y="4" width="18" height="17" rx="2" />
      {/* binding rings */}
      <path d="M8 2v4M16 2v4" />
      {/* header bar */}
      <path d="M3 9h18" />
      {/* simple week grid */}
      <path d="M7 13v6M12 13v6M17 13v6" />
      <path d="M4 16h16" />
    </svg>
  );
}

/* notes: document with folded corner + text lines */
function NoteIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* document w/ fold */}
      <path d="M14 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8z" />
      <path d="M14 2v6h6" />
      {/* lines */}
      <path d="M8 11h8M8 15h8M8 19h6" />
    </svg>
  );
}
