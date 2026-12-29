 function ejecutarDosVeces(fn) {
    fn();
    fn();



}


ejecutarDosVeces(() => console.log("Hola"));

function operar(a, b, operacion) {
    return operacion(a, b);
}

console.log(operar(5, 3, (x, y) => x + y)); // Suma
console.log(operar(5, 3, (x, y) => x - y)); // Resta
console.log(operar(5, 3, (x, y) => x * y)); // Multiplicación
console.log(operar(5, 3, (x, y) => x / y)); // División