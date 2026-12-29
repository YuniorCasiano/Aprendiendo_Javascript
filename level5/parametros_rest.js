function sumarTodos(...numeros) {
    let suma = 0;
    for (let numero of numeros) {
        suma += numero;
    }
    return suma;
}

console.log(sumarTodos(1, 2, 3, 4, 5)); // Output: 15
