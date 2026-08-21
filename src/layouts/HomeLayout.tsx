import { Outlet, useNavigate, useLocation } from "react-router";
import Navbar from "../components/Personal/Navbar";

const HomeLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isComponentPage = location.pathname.startsWith("/components");

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-color)] text-[var(--text-color)] transition-colors">
      <Navbar />

      <main className="flex-grow w-full">
        <Outlet />
      </main>

      <footer className={`w-full border-t border-stone-200 dark:border-stone-800 py-8 px-6 text-center text-xs sm:text-sm text-stone-500 dark:text-stone-400 bg-white/50 dark:bg-stone-950/50 backdrop-blur-xs transition-all ${isComponentPage ? "md:pl-72" : ""}`}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-stone-900 dark:text-stone-100">
              EaseUI
            </span>
            <span>&copy; {new Date().getFullYear()} Modern Animated React UI Library.</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate("/components")}
              className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
            >
              Components
            </button>
            <button
              onClick={() => navigate("/documentation")}
              className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
            >
              Docs
            </button>
            <a
              href="https://github.com/Amit-Ashok-Swain/Easeui-project.git"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomeLayout;
