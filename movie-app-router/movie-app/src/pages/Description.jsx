import { useNavigate, useParams } from "react-router"
import { moviesData } from "../Data"
import { useEffect, useState } from "react"
import { Button } from "react-bootstrap"

const Description = () => {
    const {id} = useParams()
    const navigate = useNavigate();
    const [movie, setMovie] = useState({})

    useEffect(() => {
    const result = moviesData.find((movie) => movie.id == id)
    setMovie(result)
    }, [id])
    
  return (
    <div className="container py-5">
      <div className="d-flex justify-content-start mb-2">
        <Button variant="outline-dark" onClick={() => navigate(-1)}>
          Back
        </Button>
      </div>
      <div
        className="text-center text-white py-3 px-4 rounded-top-3"
        style={{
          backgroundColor: "#212529",
          letterSpacing: "0.06em",
        }}
      >
        <h2 className="h3 mb-0 fw-semibold text-uppercase">{movie.title}</h2>
      </div>
      <div
        className="p-4 rounded-bottom-3 text-center"
        style={{
          backgroundColor: "#f8fafc",
          color: "#1e293b",
          border: "1.5px solid #38bdf8",
          borderTop: "none",
          boxShadow:
            "0 8px 20px rgba(56, 189, 248, 0.2), inset 0 0 12px rgba(56, 189, 248, 0.08)",
        }}
      >
        <p className="mb-0 lh-lg">{movie.description}</p>
      </div>
    </div>
  );
}

export default Description