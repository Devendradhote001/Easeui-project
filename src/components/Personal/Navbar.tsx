import { toggleTheme } from "@/features/ThemeSlice";
import { Moon, Search, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router";
import { useState, useRef, useEffect } from "react";

const ALL_COMPONENTS = ["Button", "Card", "Modal", "Input", "Navbar", "Carousel", "Tooltip"];

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { mode } = useSelector((state: { theme: { mode: string } }) => state.theme);

  const filtered = query.trim()
    ? ALL_COMPONENTS.filter((c) => c.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setOpen(true);
    val.trim() ? setSearchParams({ q: val }) : setSearchParams({});
  };

  const handleSelect = (item: string) => {
    setQuery("");
    setOpen(false);
    setSearchParams({});
    navigate(`/components/${item.toLowerCase()}`);
  };

  const clearSearch = () => {
    setQuery("");
    setSearchParams({});
    setOpen(false);
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="relative h-16 w-full flex items-center justify-between px-8">
      <h1
        onClick={() => navigate("/")}
        className="font-bold text-2xl cursor-pointer"
        style={{ color: "var(--color-text)" }}
      >
        EaseUi
      </h1>

      {/* Centered links using absolute positioning */}
      <div className="hidden md:flex items-center gap-6 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {["Components", "About", "Templates"].map((item) => (
          <span
            key={item}
            onClick={() => item === "Components" && navigate("components")}
            className="cursor-pointer transition-colors text-sm"
            style={{ color: "var(--color-text-subtle)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-subtle)")}
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div ref={ref} className="hidden sm:block relative">
          <div
            className="flex items-center rounded-md px-3 py-1.5 border"
            style={{ borderColor: "var(--color-border)" }}
          >
            <Search size={16} style={{ color: "var(--color-text-subtle)" }} />
            <input
              type="text"
              value={query}
              onChange={handleChange}
              onFocus={() => query.trim() && setOpen(true)}
              placeholder="Search..."
              className="ml-2 bg-transparent outline-none text-sm w-36"
              style={{ color: "var(--color-text)" }}
            />
            {query && (
              <button onClick={clearSearch} className="ml-1 text-xs" style={{ color: "var(--color-text-subtle)" }}>
                ✕
              </button>
            )}
          </div>

          {open && filtered.length > 0 && (
            <div
              className="absolute top-full mt-1 right-0 w-48 rounded-md shadow-lg border z-50 overflow-hidden"
              style={{ backgroundColor: "var(--color-bg)", borderColor: "var(--color-border)" }}
            >
              {filtered.map((item) => (
                <div
                  key={item}
                  onClick={() => handleSelect(item)}
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer"
                  style={{ color: "var(--color-text)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--color-surface-subtle)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <Search size={13} style={{ color: "var(--color-text-subtle)" }} />
                  {item}
                </div>
              ))}
            </div>
          )}

          {open && query.trim() && filtered.length === 0 && (
            <div
              className="absolute top-full mt-1 right-0 w-48 rounded-md shadow-lg border z-50 px-3 py-2 text-sm"
              style={{ backgroundColor: "var(--color-bg)", borderColor: "var(--color-border)", color: "var(--color-text-subtle)" }}
            >
              No results
            </div>
          )}
        </div>

        <button className="cursor-pointer p-2 rounded-full" onClick={() => dispatch(toggleTheme())}>
          {mode === "dark"
            ? <Sun size={20} className="text-yellow-400" />
            : <Moon size={20} style={{ color: "var(--color-text-subtle)" }} />
          }
        </button>
      </div>

      <button className="md:hidden" style={{ color: "var(--color-text)" }}>☰</button>
    </nav>
  );
};

export default Navbar;
