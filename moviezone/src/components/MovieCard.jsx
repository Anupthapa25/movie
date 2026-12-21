import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-gray-900 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-red-500/40">
      <div className="relative overflow-hidden">
        <img
          src={movie.image}
          alt={`${movie.title} poster`}
          loading="lazy"
          className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full bg-black/75 px-3 py-1 text-sm font-semibold text-yellow-300">★ {movie.rating}</span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-white">{movie.title}</h3>
          <span className="shrink-0 text-sm text-gray-400">{movie.year}</span>
        </div>
        <p className="mt-1 text-sm font-medium text-red-400">{movie.genre}</p>
        <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">{movie.description}</p>
        <Link to="/movies" className="mt-5 inline-flex rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600">
          Explore collection
        </Link>
      </div>
    </article>
  );
}