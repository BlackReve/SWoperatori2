let annoNascita = prompt("inserisci il tuo anno di nascita");
let annoAttuale = 2025
const CENTO = 100;

let eta = annoAttuale - annoNascita;
let mancano = CENTO - eta;

console.log("Hai " + eta + " anni e ti mancano " + mancano + " anni per arrivare a 100");