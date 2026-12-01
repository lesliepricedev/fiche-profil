// let password = "voicimonmdp";

// if (password === "voicimonmdp") {
//     console.log("je t'offre mes données perso");
// } else{
//     console.log("retourne chez toi");
    
// }
// let age = 42;

// let status = age >= 18 ? "Majeur" : "Mineur";
// console.log(status);

let price = 12.5;
let quantity = 3;
let total = price * quantity;

console.log(total);

console.log(quantity%2 === 0);

if (total >= 30) {
    console.log("Livraison offerte");
}else{
    console.log("Livraison: 4.99€");
}
let isMember = true;
let discount = total * 0.1;

if (isMember && total >= 20) {
    console.log(total - discount);
}else {
    console.log(total);
}

let orderType = quantity > 5 ? "Commande en gros" : "Commande classique";

console.log(orderType);