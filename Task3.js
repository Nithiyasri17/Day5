function showDetails(greeting) {
    console.log(`${greeting}, I'm ${this.name}. Call me at ${this.phone}`);
}
const contactObj = { name: "Meena", phone: "9999999999" };
showDetails.call(contactObj, "Hello");
showDetails.apply(contactObj, ["Hi"]);
const boundGreet = showDetails.bind(contactObj, "Hey");
boundGreet();
console.log("Call and Apply invoke function immediately. Bind returns a new function.");,