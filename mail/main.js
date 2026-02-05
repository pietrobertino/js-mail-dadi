//creo la lista con le mail degli invitati
const lista_invitati = [
    "pinco.pallino@gmail.com",
    "tizio.caio@mariomail.com",
    "mail.esempio@gmail.com",
    "mail.mail@mail.com",
    "mario.rossi@gmail.com",
    "paolo.bianchi@gmail.com",
    "gerry.scotti@gmail.com",
    "tony.pithony@gmail.com"
]

//chiedo all'utente la sua mail
const mail_utente = prompt("Inserire la propria mail");

//creo una variabile per verificare se la mail è presente nella lista
let presente = false;

//PER OGNI indirizzo email nella lista degli invitati
for (i=0; i<lista_invitati.length; i++) {
    //SE l'indirizzo della lista corrisponde con quello fornito dall'utente
    if (lista_invitati[i] === mail_utente){
        //l'email dell'utente è presente nella lista degli invitati
        presente = true;
        //smetto di cercare la corrispondenza
        break;
    }
}

//SE la mail è presente nella lista degli invitati
if (presente) {
    //comunico all'utente che fa parte degli invitati
    console.log("Lei è presente nella lista degli invitati, benvenuto.")
}
//ALTRIMENTI
else {
    //comunico all'utente che non fa parte degli invitati
    console.log("Lei non risulta invitato alla festa, la preghiamo di controllare i suoi dati.")
}