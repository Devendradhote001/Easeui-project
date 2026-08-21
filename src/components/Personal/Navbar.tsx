import { useState, useRef, useEffect } from "react";
import { toggleTheme } from "@/features/ThemeSlice";
import { Moon, Search, Sun, Menu, X, BookOpen, Layers, ArrowRight } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router";

const componentsList = [
  { name: "Button", path: "/components/button" },
  { name: "Card", path: "/components/card" },
  { name: "Modal", path: "/components/modal" },
  { name: "Input", path: "/components/input" },
  { name: "Navbar", path: "/components/navbar" },
  { name: "Carousel", path: "/components/carousel" },
  { name: "Tooltip", path: "/components/tooltip" },
  { name: "Layout", path: "/components/layout" },
  { name: "Accordion", path: "/components/accordion" },
  { name: "Badge", path: "/components/badge" },
  { name: "Tabs", path: "/components/tabs" },
  { name: "Switch", path: "/components/switch" },
  { name: "Avatar", path: "/components/avatar" },
  { name: "Progress", path: "/components/progress" },
  { name: "Skeleton", path: "/components/skeleton" },
  { name: "Alert", path: "/components/alert" },
  { name: "Dropdown", path: "/components/dropdown" },
  { name: "Toast", path: "/components/toast" },
  { name: "Sheet", path: "/components/sheet" },
  { name: "Pagination", path: "/components/pagination" },
  { name: "Kbd", path: "/components/kbd" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  const { mode } = useSelector(
    (state: { theme: { mode: string } }) => state.theme
  );

  const filteredComponents = componentsList.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNav = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    setShowSearchDropdown(false);
    setSearchQuery("");
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (filteredComponents.length > 0) {
        handleNav(filteredComponents[0].path);
      } else if (searchQuery.trim()) {
        handleNav(`/components/${searchQuery.trim().toLowerCase()}`);
      }
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-white/90 dark:bg-stone-950/90 border-b border-stone-200 dark:border-stone-800 transition-colors shadow-xs">
      <div className="w-full h-16 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex items-center gap-6 sm:gap-8">
          <div
            onClick={() => handleNav("/")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-600 via-amber-500 to-rose-400 flex items-center justify-center text-white font-extrabold text-lg shadow-sm shadow-orange-500/30 group-hover:scale-105 transition-transform">
              E
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 bg-clip-text text-transparent">
              EaseUI
            </span>
          </div>

          <div ref={searchContainerRef} className="relative hidden sm:block">
            <div className="flex items-center bg-stone-100 dark:bg-stone-900 rounded-xl px-3 py-1.5 border border-stone-300 dark:border-stone-800 focus-within:border-orange-500 dark:focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-500/20 transition-all">
              <Search size={15} className="text-stone-500 dark:text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowSearchDropdown(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchDropdown(true);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search components..."
                className="ml-2 bg-transparent outline-none text-xs sm:text-sm text-stone-900 dark:text-stone-100 placeholder-stone-500 dark:placeholder-stone-400 w-36 md:w-52 font-normal"
              />
            </div>

            {showSearchDropdown && searchQuery.trim() && (
              <div className="absolute top-full left-0 mt-1.5 w-64 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xl py-2 z-50 overflow-hidden">
                {filteredComponents.length > 0 ? (
                  filteredComponents.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => handleNav(c.path)}
                      className="w-full px-4 py-2 text-left text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-orange-50 dark:hover:bg-stone-800 hover:text-orange-600 dark:hover:text-orange-400 flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>{c.name}</span>
                      <ArrowRight size={13} className="text-stone-400" />
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-3 text-xs text-stone-500 dark:text-stone-400">
                    No components found
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <button
            onClick={() => handleNav("/components")}
            className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
              location.pathname.startsWith("/components")
                ? "text-orange-600 dark:text-orange-400 font-bold"
                : "text-stone-800 hover:text-orange-600 dark:text-stone-200 dark:hover:text-white"
            }`}
          >
            <Layers size={16} />
            <span>Components</span>
          </button>

          <button
            onClick={() => handleNav("/documentation")}
            className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
              location.pathname === "/documentation" || location.pathname === "/docs"
                ? "text-orange-600 dark:text-orange-400 font-bold"
                : "text-stone-800 hover:text-orange-600 dark:text-stone-200 dark:hover:text-white"
            }`}
          >
            <BookOpen size={16} />
            <span>Documentation</span>
          </button>

          <div className="h-4 w-px bg-stone-300 dark:bg-stone-800" />

          <button
            onClick={() => dispatch(toggleTheme())}
            aria-label="Toggle dark mode"
            className="p-2 rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900 hover:bg-orange-50 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 hover:text-orange-600 dark:hover:text-orange-400 transition-all cursor-pointer shadow-xs"
          >
            {mode === "dark" ? (
              <Sun size={17} className="text-amber-400" />
            ) : (
              <Moon size={17} className="text-stone-800" />
            )}
          </button>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => dispatch(toggleTheme())}
            aria-label="Toggle dark mode"
            className="p-2 rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-200 shadow-xs"
          >
            {mode === "dark" ? (
              <Sun size={17} className="text-amber-400" />
            ) : (
              <Moon size={17} className="text-stone-800" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-b border-stone-200 dark:border-stone-800 bg-white/95 dark:bg-stone-950/95 px-4 py-4 space-y-3 shadow-lg">
          <div className="flex items-center bg-stone-100 dark:bg-stone-900 rounded-xl px-3 py-2 border border-stone-300 dark:border-stone-800">
            <Search size={16} className="text-stone-500 dark:text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search components..."
              className="ml-2 bg-transparent outline-none text-sm text-stone-900 dark:text-stone-100 placeholder-stone-500 w-full"
            />
          </div>

          {searchQuery.trim() && (
            <div className="max-h-40 overflow-y-auto space-y-1 py-1">
              {filteredComponents.map((c) => (
                <button
                  key={c.name}
                  onClick={() => handleNav(c.path)}
                  className="w-full px-3 py-2 text-left text-xs font-semibold rounded-lg text-stone-800 dark:text-stone-200 hover:bg-orange-50 dark:hover:bg-stone-900 flex items-center justify-between"
                >
                  <span>{c.name}</span>
                  <ArrowRight size={13} className="text-stone-400" />
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-1 pt-1">
            <button
              onClick={() => handleNav("/")}
              className="px-3 py-2.5 text-left rounded-xl text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-orange-50 dark:hover:bg-stone-900"
            >
              Home
            </button>
            <button
              onClick={() => handleNav("/components")}
              className="px-3 py-2.5 text-left rounded-xl text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-orange-50 dark:hover:bg-stone-900 flex items-center justify-between"
            >
              <span>Components</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-300 font-bold">
                21 items
              </span>
            </button>
            <button
              onClick={() => handleNav("/documentation")}
              className="px-3 py-2.5 text-left rounded-xl text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-orange-50 dark:hover:bg-stone-900"
            >
              Documentation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
