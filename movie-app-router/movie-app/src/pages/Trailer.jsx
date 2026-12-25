import { useNavigate, useParams } from "react-router";
import { moviesData } from "../Data";
import { useEffect, useState } from "react";
import { Button, Ratio } from "react-bootstrap";

const Trailer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState({});

  useEffect(() => {
    const result = moviesData.find((movie) => movie.id == id);
    setMovie(result);
  }, [id]);

  return (
    <div className="mx-auto my-4" style={{ maxWidth: "850px" }}>
      <div className="d-flex justify-content-start mb-2">
        <Button variant="outline-dark" onClick={() => navigate(-1)}>Back</Button>
      </div>
      <div
        className="p-2 rounded-4"
        style={{
          backgroundColor: "#212529",
          border: "1.5px solid #6366f1",
          boxShadow:
            "0 18px 35px -10px rgba(15, 23, 42, 0.35), 0 0 22px rgba(99, 102, 241, 0.25)",
        }}
      >
        <Ratio aspectRatio="16x9" className="rounded-3 overflow-hidden">
          <iframe src={movie.trailer} title={movie.title} allowFullScreen />
        </Ratio>
      </div>
    </div>
  );
};

export default Trailer;
