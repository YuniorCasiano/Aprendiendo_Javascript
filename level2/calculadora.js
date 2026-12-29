// 1. Declarar peso y altura
let peso = 70;
let altura = 1.75;

// 2. Calcular el IMC usando el operador de exponenciación (**)
let imc = peso / (altura ** 2);

// 3 y 4. Redondear a 1 decimal y mostrar con template literals
console.log(`Tu IMC es ${imc.toFixed(1)}`);