let total = 1500;
let esMiembro = true;
let porcentajeDescuento = 0;


if (total > 5000) {
  porcentajeDescuento = 15;
} else if (total > 1000) {
  porcentajeDescuento = 10;
}

if (esMiembro) {
  porcentajeDescuento += 5;
}

let montoDescuento = total * (porcentajeDescuento / 100);
let totalFinal = total - montoDescuento;


console.log(`Monto original: $${total}`);
console.log(`Descuento aplicado (${porcentajeDescuento}%): -$${montoDescuento}`);
console.log(`Total a pagar: $${totalFinal}`);
