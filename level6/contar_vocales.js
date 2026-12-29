const frase = "Hola, ¿c0mo estas? Espero que estes teniendo un buen dia.";

let contadorVocales = 0;
const cantidadVocales = {
  a: 0,
  e: 0,
  i: 0,
  o: 0,
  u: 0
};

for (const caracter of frase) {
    const letra = caracter.toLowerCase();
    if ('aeiou'.includes(letra)) {
        contadorVocales++;

        cantidadVocales[letra]++;
    }
    }

    console.log("frase:", frase);

    console.log("Número total de vocales:", contadorVocales);
    console.log("Cantidad de cada vocal:", cantidadVocales);
