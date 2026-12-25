import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router";
import ReactStarsModule from "react-stars";
const ReactStars = ReactStarsModule.default || ReactStarsModule;

const MovieCard = ({ movie }) => {
  const navigate = useNavigate()
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        style={{ height: "320px", objectFit: "cover" }}
        variant="top"
        src={movie.posterUrl}
      />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text
          className="border p-3 rounded"
          style={{ height: "130px", overflow: "scroll" }}
        >
          {movie.description}
        </Card.Text>
        <Card.Text>
          <strong>Rate: </strong>
          {movie.rate}
        </Card.Text>
        <Card.Text>
          <ReactStars
            count={5}
            size={24}
            color2={"#ffd700"}
            half={false}
            value={movie.rate}
            edit={false}
          />
        </Card.Text>
        <div className="d-flex align-items-center justify-content-between">
          <Button
            onClick={() => navigate(`/trailer/${movie.id}`)}
            variant="primary"
          >
            Trailer
          </Button>
          <Button
            onClick={() => navigate(`/description/${movie.id}`)}
            variant="outline-primary"
          >
            Description
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
