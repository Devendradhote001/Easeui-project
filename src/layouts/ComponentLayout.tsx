import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Menu } from "lucide-react";

type Props = {};

const ComponentLayout = ({}: Props) => {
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
  ];

  return (
    <div className="flex min-h-screen" style={{ color: "var(--text-color)" }}>
      {/* Sidebar */}
      <aside
        className={`
          w-64 p-6 flex flex-col
          fixed md:static top-0 left-0 h-full z-20
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          transition-transform duration-300 ease-in-out
          md:translate-x-0
        `}
        style={{
          background: "var(--bg-color)",
          borderRight: "1px solid var(--border-color)",
        }}
      >
        <h2
          className="text-md font-bold mb-6"
          style={{ color: "var(--text-color)" }}
        >
          Components
        </h2>
        <ul className="flex flex-col gap-2">
          {components.map((item) => (
            <li
              onClick={() => navigate(item.toLowerCase())}
              key={item}
              className="cursor-pointer text-md hover:translate-x-1 transition-all duration-200 ease-in-out"
              style={{
                color:
                  location.pathname === `/components/${item.toLowerCase()}`
                    ? "var(--text-color)"
                    : "var(--text-muted)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-color)")
              }
              onMouseLeave={(e) => {
                if (
                  location.pathname !== `/components/${item.toLowerCase()}`
                ) {
                  e.currentTarget.style.color = "var(--text-muted)";
                }
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main content */}
      <div className="flex-1 ml-10 overflow-auto h-screen p-6">
        <button
          className="md:hidden mb-4"
          style={{ color: "var(--text-muted)" }}
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu size={24} />
        </button>

        <Outlet />
      </div>
    </div>
  );
};

export default ComponentLayout;
