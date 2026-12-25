import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { Link, useNavigate } from "react-router";

const Navigation = ({ isAuth }) => {
  const navigate = useNavigate();
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">React Router</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/">
            Home
          </Nav.Link>
          <Nav.Link as={Link} to="/about">
            About
          </Nav.Link>
          <Nav.Link as={Link} to="/user">
            User
          </Nav.Link>
        </Nav>
      </Container>
      <Container className="d-flex justify-content-end">
        {isAuth ? (
          <Button onClick={() => navigate("/dashboard")}>Dashboard</Button>
        ) : (
          <Button onClick={() => navigate("/login")}>Login</Button>
        )}
      </Container>
    </Navbar>
  );
};

export default Navigation;
