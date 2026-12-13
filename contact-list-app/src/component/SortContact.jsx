import { Form } from "react-bootstrap"

const SortContact = ({ setSortContact }) => {
  return (
    <Form className="d-flex justify-content-center align-items-center gap-2">
      <Form.Label className="m-0">Sort: </Form.Label>
      <Form.Select
        style={{ width: "100px" }}
        size="sm"
        aria-label="Default select example"
        onChange={(e) => setSortContact(e.target.value)}
      >
        <option value="">
          Latest
        </option>
        <option value="asc">
          A - Z
        </option>
        <option value="desc">
          Z - A
        </option>
      </Form.Select>
    </Form>
  );
}

export default SortContact