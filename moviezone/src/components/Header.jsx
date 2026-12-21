import { Link, NavLink } from "react-router-dom";

const navClass = ({ isActive }) =>
  `transition hover:text-red-400 ${isActive ? "font-semibold text-red-400" : "text-gray-300"}`;

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-gray-950/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="text-2xl font-black tracking-tight">
          <span className="text-red-500">Movie</span>Zone
        </Link>
        <nav className="flex items-center gap-5 text-sm sm:gap-8">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/movies" className={navClass}>Movies</NavLink>
          <Link to="/movies" className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-500">
            Explore
          </Link>
        </nav>
      </div>
    </header>
  );
}