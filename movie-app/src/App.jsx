import { useState } from "react";
import MovieList from "./components/MovieList";
import Navigation from "./components/Navigation";
import { moviesData } from "./Data";
import AddMovie from "./components/AddMovie";
import FilterMovies from "./components/FilterMovies";
const App = () => {
  const [movies, setMovies] = useState(moviesData);

  const [filterTitle, setFilterTitle] = useState("");

  const [filterRate, setFilterRate] = useState(0);

  const add = (newMovie) => {
    setMovies([newMovie, ...movies]);
  };

  const reset = () => {
    setFilterTitle("");
    setFilterRate(0);
  };

  return (
    <div>
      <Navigation />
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

export default App;
