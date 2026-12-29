import axios from "axios";
import { useEffect, useState } from "react";
import { Button, Card, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router";

const UserDescription = () => {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-vh-100 container">
      <Button
        onClick={() => navigate(-1)}
        className="my-2"
        variant="outline-dark"
      >
        Back
      </Button>
      <h1 className="text-center mb-4">User Description</h1>
      {loading ? (
        <div style={{ margin: "300px 0px" }}>
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : (
        <Card className="w-75 p-3 mx-auto">
          <Card.Img
            style={{
              width: "200px",
              height: "200px",
              objectFit: "cover",
              borderRadius: "50%",
            }}
            variant="top"
            className="mx-auto"
            src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
          />
          <Card.Body>
            <Card.Title>{user.name}</Card.Title>
            <Card.Text>
              {" "}
              <b>Email:</b> {user.email}
            </Card.Text>
            <Card.Text>
              {" "}
              <b>Phone:</b> {user.phone}
            </Card.Text>
            <Card.Text>
              {" "}
              <b>Username:</b> {user.username}
            </Card.Text>
            <Card.Text>
              {" "}
              <b>Address:</b> {user && user.address.city}{" "}
              {user && user.address.street}
            </Card.Text>
            <Card.Text>
              {" "}
              <b>Website:</b> {user && user.website}
            </Card.Text>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default UserDescription;
