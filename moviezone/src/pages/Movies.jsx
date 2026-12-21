import { useMemo, useState } from "react";
import MovieCard from "../components/MovieCard";
import movies from "../data/movies";

const genres = ["All", ...new Set(movies.map((movie) => movie.genre))];

export default function Movies() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const filteredMovies = useMemo(() => movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesGenre = genre === "All" || movie.genre === genre;
    return matchesTitle && matchesGenre;
  }), [search, genre]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 text-white sm:px-8">
      <div className="mb-10">
        <p className="text-sm font-bold uppercase tracking-widest text-red-400">Explore the collection</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">All movies</h1>
        <p className="mt-3 text-gray-400">Search by title or choose a genre to find your next watch.</p>
      </div>

      <div className="mb-9 grid gap-4 sm:grid-cols-[1fr_220px]">
        <label className="sr-only" htmlFor="movie-search">Search movies</label>
        <input
          id="movie-search"
          type="search"
          placeholder="Search movies by title..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-gray-900 px-5 py-3.5 text-white outline-none placeholder:text-gray-500 focus:border-red-500"
        />
        <label className="sr-only" htmlFor="genre-filter">Filter by genre</label>
        <select
          id="genre-filter"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          className="rounded-xl border border-white/10 bg-gray-900 px-5 py-3.5 text-white outline-none focus:border-red-500"
        >
          {genres.map((item) => <option key={item} value={item}>{item === "All" ? "All genres" : item}</option>)}
        </select>
      </div>

      <p className="mb-5 text-sm text-gray-400" aria-live="polite">{filteredMovies.length} movie{filteredMovies.length === 1 ? "" : "s"} found</p>
      {filteredMovies.length ? (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
          <h2 className="text-xl font-bold">No movies found</h2>
          <p className="mt-2 text-gray-400">Try another title or select a different genre.</p>
          <button onClick={() => { setSearch(""); setGenre("All"); }} className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 font-semibold hover:bg-red-500">Clear filters</button>
        </div>
      )}
    </section>
  );
}