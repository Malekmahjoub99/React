import MovieCard from "./MovieCard";

const MovieList = ({ movies, filterTitle, filterRate }) => {
  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = filterTitle
      ? movie.title.toLowerCase().includes(filterTitle.toLowerCase().trim())
      : true;

    const matchesRate = filterRate ? movie.rate === filterRate : true;
    return matchesTitle && matchesRate;
  });

  return (
    <div className="d-flex align-items-center justify-content-center gap-5 flex-wrap">
      {filteredMovies.length > 0 ? (
        filteredMovies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))
      ) : (
        <p>
          <strong>
            <em>No movies found!</em>
          </strong>
        </p>
      )}
    </div>
  );
};

export default MovieList;
