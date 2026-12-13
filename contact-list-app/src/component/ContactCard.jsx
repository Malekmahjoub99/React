import { Card } from "react-bootstrap";
import ContactForm from "./ContactForm";
import DeleteContact from "./DeleteContact";

const ContactCard = ({ contact, deleteContact, editContact, isDeleted }) => {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        variant="top"
        style={{ height: "250px", objectFit: "cover" }}
        src={contact.imageUrl?.trim() || "/5780151_60823.svg"}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/5780151_60823.svg";
        }}
      />
      <Card.Body>
        <Card.Title>{contact.fullName}</Card.Title>
        <Card.Text>
          <b>Email: </b> {contact.email}
        </Card.Text>
        <Card.Text>
          <b>Phone number: </b> {contact.phone}
        </Card.Text>
        {!isDeleted && (
          <div className="d-flex justify-content-between">
            <ContactForm contact={contact} edit={editContact}>
              Edit
            </ContactForm>

            <DeleteContact deleteContact={deleteContact} id={contact.id} />
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default ContactCard;
