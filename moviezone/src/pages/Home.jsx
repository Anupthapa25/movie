import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import movies from "../data/movies";

export default function Home() {
  return (
    <div className="text-white">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(153,27,27,0.45),transparent_45%),linear-gradient(110deg,#030712_15%,#111827_65%,#450a0a)]" />
        <div className="mx-auto flex min-h-[570px] max-w-7xl items-center px-5 py-20 sm:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.28em] text-red-400">Your movie discovery starts here</p>
            <h1 className="text-5xl font-black leading-[1.08] sm:text-6xl lg:text-7xl">
              Find your next <span className="text-red-500">favourite</span> movie.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-gray-300 sm:text-lg">
              From unforgettable classics to exciting adventures, explore films worth adding to your watchlist.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/movies" className="rounded-lg bg-red-600 px-7 py-3 font-bold transition hover:bg-red-500">Explore movies <span aria-hidden="true">→</span></Link>
              <a href="#featured" className="rounded-lg border border-white/20 px-7 py-3 font-semibold transition hover:bg-white/10">See featured</a>
            </div>
            <div className="mt-12 flex flex-wrap gap-8 text-sm text-gray-400">
              <div><span className="block text-2xl font-bold text-white">9+</span>Curated films</div>
              <div><span className="block text-2xl font-bold text-white">6+</span>Genres to explore</div>
              <div><span className="block text-2xl font-bold text-white">Anytime</span>Movie inspiration</div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-red-400">A hand-picked selection</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">Featured movies</h2>
          </div>
          <Link to="/movies" className="font-semibold text-red-400 hover:text-red-300">View all movies →</Link>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {movies.slice(0, 3).map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      </section>

      <section className="border-y border-white/10 bg-gradient-to-r from-red-950/50 to-gray-900 px-5 py-16 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-red-400">Your next movie night</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black sm:text-4xl">A great story is just one click away.</h2>
        <p className="mt-4 text-gray-400">Browse the collection and find something you will love.</p>
        <Link to="/movies" className="mt-7 inline-flex rounded-lg bg-red-600 px-7 py-3 font-bold hover:bg-red-500">Browse all movies</Link>
      </section>
    </div>
  );
}