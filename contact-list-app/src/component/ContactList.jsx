import ContactCard from "./ContactCard";

const ContactList = ({
  contacts,
  filter,
  deleteContact,
  sortContact,
  editContact,
  isDeleted,
  clearDeletedContacts,
  activeView,
  deletedContacts,
}) => {
  const sortedContacts = [...contacts].sort((a, b) => {
    const nameOrder = a.fullName.localeCompare(b.fullName, undefined, {
      sensitivity: "base",
    });
    return sortContact === "asc"
      ? nameOrder
      : sortContact === "desc"
        ? -nameOrder
        : 0;
  });

  // New filtering logic
  const filteredContacts = sortedContacts.filter((contact) =>
    contact.fullName.toUpperCase().includes(filter.toUpperCase().trim()),
  );

  return (
    <div className="my-4">
      {/* Clear All button */}
      {activeView === "deleted" && deletedContacts.length > 0 && (
        <div className="d-flex justify-content-center w-100 mb-4">
          <button className="btn btn-danger" onClick={clearDeletedContacts}>
            Clear All
          </button>
        </div>
      )}

      {/* Contacts container */}
      <div className="d-flex justify-content-center flex-wrap gap-5">
        {contacts.length === 0 ? (
          <p className="text-center py-5 text-secondary">
            <strong>
              {isDeleted ? "No deleted contacts." : "Contact list is empty."}
            </strong>
          </p>
        ) : filteredContacts.length === 0 ? (
          <p className="text-center py-5 text-secondary">
            <strong>No contacts found matching "{filter}".</strong>
          </p>
        ) : (
          filteredContacts.map((contact) => (
            <ContactCard
              deleteContact={deleteContact}
              contact={contact}
              key={contact.id}
              editContact={editContact}
              isDeleted={isDeleted}
              clearDeletedContacts={clearDeletedContacts}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ContactList;
