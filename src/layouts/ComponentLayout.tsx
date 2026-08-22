import { useState } from "react";
import { Outlet, useLocation, useNavigate, useSearchParams } from "react-router";
import { Menu } from "lucide-react";

const ALL_COMPONENTS = ["Button", "Card", "Modal", "Input", "Navbar", "Carousel", "Tooltip", "Layout"];

const ComponentLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const components = query.trim()
    ? ALL_COMPONENTS.filter((c) => c.toLowerCase().includes(query.toLowerCase()))
    : ALL_COMPONENTS;

  return (
    <div className="flex min-h-screen" style={{ color: "var(--color-text)" }}>
      <aside
        className={`w-64 shrink-0 p-6 flex flex-col border-r fixed top-16 left-0 h-[calc(100vh-4rem)] z-20 transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        style={{ backgroundColor: "var(--color-bg)", borderColor: "var(--color-border)" }}
      >
        <h2 className="text-md font-bold mb-6">Components</h2>
        <ul className="flex flex-col gap-2">
          {components.map((item) => (
            <li
              key={item}
              onClick={() => navigate(item.toLowerCase())}
              className={`cursor-pointer text-md hover:translate-x-1 transition-all duration-200 ${
                location.pathname === `/components/${item.toLowerCase()}` ? "opacity-100 font-medium" : "opacity-50"
              }`}
              style={{ color: "var(--color-text)" }}
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex-1 md:ml-64 p-6 pb-16 min-w-0">
        <button className="md:hidden mb-4" style={{ color: "var(--color-text)" }} onClick={() => setSidebarOpen(!sidebarOpen)}>
          <Menu size={24} />
        </button>
        <Outlet />
      </div>
    </div>
  );
};

export default ComponentLayout;
