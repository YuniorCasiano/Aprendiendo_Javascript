const calcularOperaciones = (a, b) => ({
    suma: a + b,
    resta: a - b,
    multiplicacion: a * b,
    division: Number((a / b).toFixed(2))
});

const resultado = calcularOperaciones(5, 3);

console.log(resultado);                
console.log(resultado.suma);           
console.log(resultado.resta);          
console.log(resultado.multiplicacion); 
console.log(resultado.division);     


const sumar = (a, b) => a + b;

console.log(sumar(5, 3));

const cuadrado = (x) => x * x;

console.log(cuadrado(4));

const dividir = (a, b) => a / b;

console.log(dividir(10, 2));

const hipotenusa = (a, b) => Math.sqrt(a * a + b * b);

console.log(hipotenusa(3, 4));