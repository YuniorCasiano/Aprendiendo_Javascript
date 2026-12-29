let edad = 22;
let tieneLicencia = true;

if (edad >= 18 && edad <= 65 && tieneLicencia) {
    console.log("Eres un adulto y tienes licencia");
} else if (edad < 18 || edad > 65) {
    console.log("No eres un adulto");
}

let esSabado = false;
let esDomingo = true;
let esFinDeSemana = esSabado || esDomingo;
console.log("¿Es fin de semana?:", esFinDeSemana);

let tieneCarnet = false;
let carnetVencido = !tieneCarnet;
console.log("¿Tiene el carnet vencido?:", carnetVencido);
