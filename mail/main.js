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

const mail_utente = prompt("Inserire la propria mail");

let presente = false;

for (i=0; i<lista_invitati.length; i++) {
    if (lista_invitati[i] === mail_utente){
        presente = true;
        break;
    }
}

if (presente) {
    console.log("Lei è presente nella lista degli invitati, benvenuto.")
}
else {
    console.log("Lei non risulta invitato alla festa, la preghiamo di controllare i suoi dati.")
}