import { Button } from "react-bootstrap";

const Hero = () => {
  return (
    <div className="container py-5 col-md-8">
      <div className="row align-items-center">
        <div className="border p-5 rounded shadow bg-white">
          <h1>Find the perfect laptop for you</h1>
          <p>
            Discover our collection of laptops designed for work, study,
            creativity, and entrainment. Find the perfect combination of
            performance, style, and affordability.
          </p>
          <Button variant="dark" href="#products">
            Explore Laptops
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
