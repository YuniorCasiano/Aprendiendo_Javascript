let anio=2022;

const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0);

console.log(esBisiesto ? 'Es bisiesto' : 'No es bisiesto');

