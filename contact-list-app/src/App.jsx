import { useEffect, useState } from "react";
import ContactForm from "./component/ContactForm";
import ContactList from "./component/ContactList";
import Navigation from "./component/Navigation";
import SearchBar from "./component/SearchBar";
import SortContact from "./component/SortContact";

const App = () => {
  const [filter, setFilter] = useState("");

  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem("contacts");
    return savedContacts ? JSON.parse(savedContacts) : [];
  });

  const [sortContact, setSortContact] = useState("");

  const [deletedContacts, setDeletedContacts] = useState(() => {
    const savedDeletedContacts = localStorage.getItem("deletedContacts");
    return savedDeletedContacts ? JSON.parse(savedDeletedContacts) : [];
  });

  const clearDeletedContacts = () => {
    setDeletedContacts([]);
  };

  const [activeView, setActiveView] = useState("all");

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem("deletedContacts", JSON.stringify(deletedContacts));
  }, [deletedContacts]);

  const add = (newContact) => {
    setContacts([newContact, ...contacts]);
  };

  const deleteContact = (id) => {
    const contactToDelete = contacts.find((contact) => contact.id === id);

    if (!contactToDelete) return;

    setDeletedContacts((prev) => [...prev, contactToDelete]);

    setContacts((currentContacts) =>
      currentContacts.filter((contact) => contact.id !== id),
    );
  };

  const editContact = (updatedContact) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact,
      ),
    );
  };

  const displayedContacts =
    activeView === "deleted" ? deletedContacts : contacts;

  return (
    <div>
      <Navigation activeView={activeView} setActiveView={setActiveView} />
      {activeView === "all" && (
        <div className="container my-3">
          <ContactForm add={add}>Add contact</ContactForm>
        </div>
      )}
      <SearchBar setFilter={setFilter} />
      <SortContact setSortContact={setSortContact} />
      <ContactList
        contacts={displayedContacts}
        filter={filter}
        deleteContact={deleteContact}
        sortContact={sortContact}
        editContact={editContact}
        isDeleted={activeView === "deleted"}
        activeView={activeView}
        deletedContacts={deletedContacts}
        clearDeletedContacts={clearDeletedContacts}
      />
    </div>
  );
};

export default App;
