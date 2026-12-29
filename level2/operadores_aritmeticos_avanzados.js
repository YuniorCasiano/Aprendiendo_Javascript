// 1. Módulo (%)
const resto = 17 % 5;
console.log("17 % 5 =", resto); // 2

// 2. Potencia (**)
const potencia = 2 ** 10;
console.log("2 ** 10 =", potencia); // 1024

// 3. Incremento postfijo (n++) y prefijo (++n)
let n = 5;
console.log("Valor devuelto por n++:", n++); // Devuelve 5 (luego n pasa a valer 6)
console.log("Valor actual de n:", n); // 6

console.log("Valor devuelto por ++n:", ++n); // Incrementa primero a 7 y luego devuelve 7
console.log("Valor actual de n:", n); // 7

// 4. Saber si 10 es divisible entre 3
const esDivisible = 10 % 3 === 0;
console.log("¿10 es divisible entre 3?:", esDivisible); // false (el resto es 1)
