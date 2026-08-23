import { toggleTheme } from "@/features/ThemeSlice";
import { Moon, Search, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { mode } = useSelector(
    (state: { theme: { mode: string } }) => state.theme
  );

  return (
    <nav
      className="h-16 w-full flex items-center justify-between px-8"
      style={{ borderBottom: "1px solid var(--border-color)" }}
    >
      {/* Left: logo + search */}
      <div className="flex items-center gap-10">
        <h1
          onClick={() => navigate("/")}
          className="font-bold text-2xl cursor-pointer"
          style={{ color: "var(--text-color)" }}
        >
          EaseUi
        </h1>

        <div
          className="hidden sm:flex items-center rounded-md px-3 py-1.5"
          style={{
            background: "var(--surface-color)",
            border: "1px solid var(--border-color)",
          }}
        >
          <Search size={18} style={{ color: "var(--text-muted)" }} />
          <input
            type="text"
            placeholder="Search components"
            className="ml-2 bg-transparent outline-none text-sm"
            style={{
              color: "var(--text-color)",
            }}
          />
        </div>
      </div>

      {/* Right: nav links + theme toggle */}
      <ul
        className="hidden md:flex items-center gap-6"
        style={{ color: "var(--text-muted)" }}
      >
        <li
          onClick={() => navigate("components")}
          className="cursor-pointer transition-colors"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--text-color)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--text-muted)")
          }
        >
          Components
        </li>
        <li
          className="cursor-pointer transition-colors"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--text-color)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--text-muted)")
          }
        >
          About
        </li>
        <li
          className="cursor-pointer transition-colors"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--text-color)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--text-muted)")
          }
        >
          Templates
        </li>

        {/* Theme toggle */}
        <li
          className="cursor-pointer p-2 rounded-full transition-colors"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--surface-hover)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
          onClick={() => dispatch(toggleTheme())}
        >
          {mode === "dark" ? (
            <Sun size={20} className="text-yellow-400" />
          ) : (
            <Moon size={20} style={{ color: "var(--text-muted)" }} />
          )}
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        className="md:hidden"
        style={{ color: "var(--text-muted)" }}
      >
        ☰
      </button>
    </nav>
  );
};

export default Navbar;
