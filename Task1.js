const user = {
    name: "Nithiya",
    age: 22,
    contact: {
        phone: "9876543210",
        email: "nithiya@example.com"
    }
};
const { name, age } = user;
console.log("Name:", name);
console.log("Age:", age);
const { contact: { phone, email } } = user;
console.log("Phone:", phone);
console.log("Email:", email);
console.log("Using dot:", user.name);
console.log("Using bracket:", user["age"]);
console.log("\nIterating over user object:");
for (let key in user) {
    if (typeof user[key] === "object") {
        for (let subKey in user[key]) {
            console.log(`${subKey}: ${user[key][subKey]}`);
        }
    } else {
        console.log(`${key}: ${user[key]}`);
    }
}