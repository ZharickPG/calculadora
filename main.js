
var bro1 = "nyon";

var vidaenemigo = 70;
var vidajugador = 50;

function resultado(tipo) {

    var ataque = 0;

    // 4 tipos de ataque
    if (tipo == 1) ataque = 10;
    if (tipo == 2) ataque = 14;
    if (tipo == 3) ataque = 18;
    if (tipo == 4) ataque = Math.floor(Math.random() * 27);

    vidaenemigo = vidaenemigo - ataque;
    console.log("el ataque dejo al enemigo con ", vidaenemigo);

    // enemigo ataca
    var ataqueEnemigo = Math.floor(Math.random() * 20);
    vidajugador = vidajugador - ataqueEnemigo;

    console.log("el enemigo te dejo con ", vidajugador);

    actualizar();
    final();
}

function actualizar() {
    document.getElementById("vidaE").textContent = vidaenemigo;
    document.getElementById("vidaJ").textContent = vidajugador;
}

function final() {
    var img = document.getElementById("imgFinal");
    var mensaje = document.getElementById("mensaje"); 

    if (vidajugador <= 0) {
        img.src = "perdiste.png";
        mensaje.textContent = "perdiste buuu";
        console.log("perdiste");
    }

    if (vidaenemigo <= 0) {
        img.src = "ganaste.png";
        mensaje.textContent = "ganaste yeii";
        console.log("ganaste");
    }
}

