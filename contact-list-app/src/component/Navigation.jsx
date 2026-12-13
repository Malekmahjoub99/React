import { Container, Nav, Navbar } from "react-bootstrap";

const Navigation = ({ activeView, setActiveView }) => {
  return (
    <Navbar expand="lg" className="bg-dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">Contact List App</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              active={activeView === "all"}
              onClick={() => setActiveView("all")}
            >
              All Contacts
            </Nav.Link>

            <Nav.Link
              active={activeView === "deleted"}
              onClick={() => setActiveView("deleted")}
            >
              Deleted
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
