import { Nav } from "react-bootstrap";
import { Link, Outlet } from "react-router";

const User = () => {
  return (
    <div>
      <h1 className="text-center py-5">User page</h1>
      <Nav>
        <Nav.Link as={Link} to="/user/account">Account</Nav.Link>
        <Nav.Link as={Link} to="/user/settings">Settings</Nav.Link>
      </Nav>
      <Outlet />
    </div>
  );
}

export default User