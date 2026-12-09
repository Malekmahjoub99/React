import { Button, Form } from "react-bootstrap";
import { RiResetLeftLine } from "react-icons/ri";
import ReactStarsModule from "react-stars";
const ReactStars = ReactStarsModule.default || ReactStarsModule;
const FilterMovies = ({
  filterTitle,
  setFilterTitle,
  filterRate,
  setFilterRate,
  reset,
}) => {
  return (
    <div className="container my-3">
      <Form>
        <Form.Control
          placeholder="Filter by movie's title"
          type="text"
          value={filterTitle}
          style={{ width: "300px" }}
          onChange={(e) => setFilterTitle(e.target.value)}
        />
        <ReactStars
          onChange={(newRate) => setFilterRate(newRate)}
          count={5}
          size={32}
          color2={"#ffd700"}
          half={false}
          value={filterRate}
        />
        <Button
          className="d-flex justify-content-center align-items-center"
          onClick={reset}
          variant="outline-dark"
        >
          <RiResetLeftLine size={22} />
        </Button>
      </Form>
    </div>
  );
};

export default FilterMovies;
