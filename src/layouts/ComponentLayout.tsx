import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Menu, X, Sparkles } from "lucide-react";

const ComponentLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const components = [
    "Button",
    "Card",
    "Modal",
    "Input",
    "Navbar",
    "Carousel",
    "Tooltip",
    "Layout",
    "Accordion",
    "Badge",
    "Tabs",
    "Switch",
    "Avatar",
    "Progress",
    "Skeleton",
    "Alert",
    "Dropdown",
    "Toast",
    "Sheet",
    "Pagination",
    "Kbd",
  ];

  // Lock background scroll when mobile sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  // Close sidebar on Escape key or route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  const handleNavigate = (path: string) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <div className="flex w-full min-h-[calc(100vh-4rem)] bg-[var(--bg-color)] text-[var(--text-color)] transition-colors relative">
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`
          w-64 sm:w-72 md:w-64 p-5 flex flex-col shrink-0
          border-r border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900
          fixed top-0 md:top-16 bottom-0 left-0 z-50 md:z-20
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          transition-transform duration-300 ease-in-out will-change-transform
          md:translate-x-0 shadow-2xl md:shadow-none
        `}
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-200 dark:border-stone-800 shrink-0 pt-2 md:pt-0">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-800 dark:text-stone-300">
            <Sparkles size={14} className="text-orange-500" />
            <span>Components ({components.length})</span>
          </div>
          <button
            className="md:hidden p-1.5 rounded-lg text-stone-700 hover:text-stone-900 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer transition-colors"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <ul className="flex flex-col gap-1 overflow-y-auto pr-1 flex-1 -webkit-overflow-scrolling-touch">
          {components.map((item) => {
            const path = item.toLowerCase();
            const isActive = location.pathname === `/components/${path}`;
            return (
              <li
                key={item}
                onClick={() => handleNavigate(path)}
                className={`px-3.5 py-2.5 md:py-2 rounded-xl cursor-pointer text-xs sm:text-sm font-semibold transition-all duration-150 flex items-center justify-between select-none ${
                  isActive
                    ? "bg-orange-100/90 text-orange-950 font-bold border border-orange-300 shadow-xs dark:bg-orange-950/70 dark:text-orange-200 dark:border-orange-800 translate-x-1"
                    : "text-stone-700 hover:text-stone-950 hover:bg-stone-100/80 dark:text-stone-300 dark:hover:text-stone-100 dark:hover:bg-stone-800/60"
                }`}
              >
                <span>{item}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-xs shadow-orange-500" />
                )}
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 md:ml-64 p-4 sm:p-6 md:p-10 pb-20">
        <button
          className="md:hidden mb-6 px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 flex items-center gap-2 text-xs sm:text-sm font-bold shadow-xs hover:border-orange-400 active:scale-98 transition-all cursor-pointer"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open components sidebar"
        >
          <Menu size={16} className="text-orange-500" />
          <span>Browse Components ({components.length})</span>
        </button>

        <Outlet />
      </div>
    </div>
  );
};

export default ComponentLayout;
