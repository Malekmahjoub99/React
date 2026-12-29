import axios from "axios";
import { useEffect, useState } from "react";
import UserCard from "./UserCard";
import { Spinner } from "react-bootstrap";

const UserList = () => {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="container my-5">
      <label htmlFor="user-search" className="form-label">
        Search users by name
      </label>
      <input
        id="user-search"
        className="form-control mb-4"
        type="search"
        placeholder="Enter a name"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      {loading ? (
        <div className="d-flex justify-content-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : filteredUsers.length > 0 ? (
        <div className="d-flex flex-wrap gap-5 justify-content-center">
          {filteredUsers.map((user) => (
            <UserCard user={user} key={user.id} />
          ))}
        </div>
      ) : (
        <p className="text-center">
          <b>
            <i>No Users Found.</i>
          </b>
        </p>
      )}
    </div>
  );
};

export default UserList;
