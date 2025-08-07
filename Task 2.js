let contacts = [
    { name: "Ravi", phone: "1234567890", email: "ravi@example.com" },
    { name: "Sita", phone: "2345678901", email: "sita@example.com" }
];
contacts.forEach(c => console.log(`Name: ${c.name}, Email: ${c.email}`));
function addContacts(...newContacts) {
    contacts.push(...newContacts);
}
addContacts(
    { name: "Kavi", phone: "3456789012", email: "kavi@example.com" },
    { name: "Lalitha", phone: "4567890123", email: "lalitha@example.com" }
);
const moreContacts = [
    { name: "Arun", phone: "5678901234", email: "arun@example.com" }
];
const allContacts = [...contacts, ...moreContacts];
console.log("All Contacts:", allContacts);
function printNameAndPhone({ name, phone }) {
    console.log(`User: ${name}, Phone: ${phone}`);
}
allContacts.forEach(printNameAndPhone);