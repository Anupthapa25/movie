import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gray-950 text-gray-400">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        <div>
          <Link to="/" className="text-2xl font-black text-white"><span className="text-red-500">Movie</span>Zone</Link>
          <p className="mt-3 max-w-sm text-sm leading-6">Discover movies, explore stories, and find something great for your next movie night.</p>
        </div>
        <div>
          <h2 className="font-semibold text-white">Quick links</h2>
          <div className="mt-3 flex flex-col items-start gap-2 text-sm">
            <Link className="hover:text-red-400" to="/">Home</Link>
            <Link className="hover:text-red-400" to="/movies">All movies</Link>
          </div>
        </div>
        <div>
          <h2 className="font-semibold text-white">About MovieZone</h2>
          <p className="mt-3 text-sm leading-6">A simple place to browse a hand-picked collection of films and discover your next favourite.</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs">
        © {new Date().getFullYear()} MovieZone. All rights reserved.
      </div>
    </footer>
  );
}