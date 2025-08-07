let contacts = [
    { name: "Nithiya", phone: "9876543210", email: "nithiya@example.com" },
    { name: "Rahul", phone: "9123456780", email: "rahul@example.com" }
];
function displayContact(contact) {
    console.log(`Name: ${contact.name}, Phone: ${contact.phone}, Email: ${contact["email"]}`);
}
function showAllContacts(contactList) {
    for (let contact of contactList) {
        displayContact(contact);
    }
}
console.log("All Contacts:");
showAllContacts(contacts);
function addContacts(...newContacts) {
    contacts.push(...newContacts);
}
addContacts(
    { name: "Asha", phone: "9988776655", email: "asha@example.com" },
    { name: "Karan", phone: "8877665544", email: "karan@example.com" }
);

console.log("\nContacts after adding:");
showAllContacts(contacts);
let moreContacts = [
    { name: "Vikram", phone: "9090909090", email: "vikram@example.com" }
];

let allContacts = [...contacts, ...moreContacts];

console.log("\nAll Contacts after merge:");
showAllContacts(allContacts);
let contactPrinter = {
    print: function () {
        console.log(`(bind) Name: ${this.name}, Phone: ${this.phone}`);
    }
};

let contactObj = { name: "Bindu", phone: "1234567890" };

console.log("\nUsing call:");
contactPrinter.print.call(contactObj);

console.log("\nUsing apply:");
contactPrinter.print.apply(contactObj);

console.log("\nUsing bind:");
let boundPrint = contactPrinter.print.bind(contactObj);
boundPrint(); 