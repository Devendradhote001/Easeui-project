import { Outlet } from "react-router";
import Navbar from "../components/Personal/Navbar";

type Props = {};

const HomeLayout = ({}: Props) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30" style={{ backgroundColor: "var(--color-bg)", borderBottom: "1px solid var(--color-border)" }}>
        <Navbar />
      </header>
      <main className="flex-grow overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default HomeLayout;
