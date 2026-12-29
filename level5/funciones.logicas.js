const esMayorDeEdad = (edad) => {   
        if (typeof edad !== 'number' || Number.isNaN(edad) || edad < 0) {
        return false;
    }
    return edad >= 18;
}

console.log(esMayorDeEdad(20)); 
console.log(esMayorDeEdad(15)); 
console.log(esMayorDeEdad(-5)); 
console.log(esMayorDeEdad("20")); 
