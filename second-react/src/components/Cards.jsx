import { Button, Card } from "react-bootstrap";
import laptops from "../laptops";

const Cards = () => {
  return (
    <div id="products" className="container py-4">
      <div className="row g-4">
        {laptops.laptop.map((laptop) => (
          <div className="col-12 col-md-6 col-lg-4" key={laptop.id}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={laptop.image}
                alt={laptop.title}
                style={{ height: "220px", objectFit: "contain" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{laptop.title}</Card.Title>
                <Card.Text
                  className={
                    laptop.id === 2 || laptop.id === 3
                      ? "card-description-scroll"
                      : ""
                  }
                  style={{ whiteSpace: "pre-line" }}
                >
                  {laptop.description}
                </Card.Text>
                <Button className="mt-auto align-self-start" variant="dark">
                  View details
                </Button>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;
