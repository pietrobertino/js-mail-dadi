//estraggo un numero randomico da 1 a 6 per il computer
const num_computer = Math.floor(Math.random() * 6) + 1;
//estraggo un numero randomico da 1 a 6 per l'utente
const num_utente = Math.floor(Math.random() * 6) + 1;

//creo il messaggio da stampare alla fine, con i numeri dell'utente e del computer
let message = `Numero del computer: ${num_computer}; Numero dell'utente: ${num_utente}. `;

//SE il numero del computer è maggiore di quello dell'utente
if (num_computer > num_utente) {
    //aggiungo al messaggio "Vince il computer"
    message = message.concat("Vince il computer!");
}
//ALTRIMENTI SE il numero del computer è minore di quello dell'utente
else if (num_computer < num_utente) {
    // aggiungo al messaggio "hai vinto"
    message = message.concat("Hai vinto!");
}
//ALTRIMENTI 
else {
    // aggiungo al messaggio "pareggio"
    message = message.concat("Pareggio!");
}

//stampo a schermo il messaggio
console.log(message);