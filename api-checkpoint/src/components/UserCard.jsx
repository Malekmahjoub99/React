import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router";

const UserCard = ({ user }) => {
    const navigate = useNavigate()
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        variant="top"
        src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
      />
      <Card.Body>
        <Card.Title>{user.name}</Card.Title>
        <Card.Text>Email: {user.email}</Card.Text>
        <Card.Text>Phone: {user.phone}</Card.Text>
        <Button onClick={()=> navigate(`/description/${user.id}`)} variant="dark">More details</Button>
      </Card.Body>
    </Card>
  );
};

export default UserCard;
