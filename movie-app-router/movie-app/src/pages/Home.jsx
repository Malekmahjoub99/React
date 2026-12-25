import AddMovie from "../components/AddMovie";
import FilterMovies from "../components/FilterMovies";
import MovieList from "../components/MovieList";

const Home = ({
  add,
  filterTitle,
  setFilterTitle,
  setFilterRate,
  filterRate,
  reset,
  movies,
}) => {
  return (
    <div>
      <AddMovie add={add} />
      <FilterMovies
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        setFilterRate={setFilterRate}
        filterRate={filterRate}
        reset={reset}
      />
      <MovieList
        filterRate={filterRate}
        filterTitle={filterTitle}
        movies={movies}
      />
    </div>
  );
};

export default Home;
