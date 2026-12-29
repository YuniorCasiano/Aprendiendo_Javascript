let n = 7;
let esPrimo = true;

for (let i = 2; i < n; i++) {
    if (n % i === 0) {
        esPrimo = false;
        break;
    }
}

if (esPrimo) {
    console.log(n + ' es un número primo.');
} else {
    console.log(n + ' no es un número primo.');
}