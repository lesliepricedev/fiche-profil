console.log("Fiche profil prête!");

const firstName = "Leslie";
const lastName = "Price";
let city = "Mendoza";
let age = 39;
let followersCount = 109;
let isVerified = false;

console.log(`La variable firstName a une valeur de ${firstName} et son type est:`, typeof firstName, ".");
console.log(`La variable lastName a une valeur de ${lastName} et son type est:`, typeof lastName);
console.log(`La variable city a une valeur de ${city} et son type est:`, typeof city);
console.log(`La variable age a une valeur de ${age} et son type est:`, typeof age);
console.log(`La variable followersCount a une valeur de ${followersCount} et son type est:`, typeof followersCount);
console.log(`La variable isVerified a une valeur de ${isVerified} et son type est:`, typeof isVerified);

followersCount += 1;
isVerified = true;

console.log(followersCount, ", ", isVerified);

const profile = {
    firstName: "Leslie",
    lastName: "Price",
    city: "Mendoza",
    age : 39,
    followersCount: 110,
    isVerified: false,

}

console.log(profile.city);
console.log(profile["age"]);

profile.job = "Développeuse Web";
profile.city = "Lyon";

console.log(profile);

const interests = ["tango", "yoga", "bricolage"];

console.log(interests[0], ", ", interests[interests.length -1], ",", interests.length);
interests.unshift("raclette");
interests.push("vélo");

profile.interests = interests;

console.log(profile);

function sayWelcome() {
    console.log("Bienvenue sur ton profil !");
}

sayWelcome();

function sayHello(name) {
    console.log(`Bonjour ${name} !`);
}

sayHello("Harena");
sayHello("Noémie");

function presentProfile(profile) {

    return (`Bonjour, Je suis ${profile.firstName} ${profile.lastName}, j'habite à ${profile.city} et j'ai ${profile.followersCount} abonnés !`);

}
let presentation = presentProfile(profile);

console.log(presentation);

function logProfile(profile) {
    console.log(`Bonjour, Je suis ${profile.firstName}  ${profile.lastName},j'habite à ${profile.city} et j'ai ${profile.followersCount} abonnés !`);
}
 logProfile(profile);


