import { Container, Row, Col } from "react-bootstrap";

const Features = () => {
  return (
    <section id="features" className="py-5 bg-light">
      <Container>
        <div className="text-center" style={{ marginBottom: "25px" }}>
          <h2>Why Choose Us?</h2>
          <p>Everything you need to find your ideal laptop.</p>
        </div>

        <Row className="text-center g-4">
          <Col md={4}>
            <h4>⚡ Performance</h4>
            <p>Powerful laptops for work, study and gaming.</p>
          </Col>

          <Col md={4}>
            <h4>💻 Variety</h4>
            <p>Explore different models to suit your needs.</p>
          </Col>

          <Col md={4}>
            <h4>💰 Great Value</h4>
            <p>Find quality laptops at competitive prices.</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Features;
