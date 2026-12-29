let frase = ' Aprendiendo JavaScript ';


let sinEspacios = frase.trim();
console.log('1. trim():', `"${sinEspacios}"`);
console.log('2. toUpperCase():', sinEspacios.toUpperCase());
console.log('3. toLowerCase():', sinEspacios.toLowerCase());


console.log("4. includes('Java'):", sinEspacios.includes('Java')); 


let palabras = sinEspacios.split(' ');
console.log('5. split(" "):', palabras); 
console.log('6. join("-"):', palabras.join('-')); 


console.log("7. startsWith('Aprendiendo'):", sinEspacios.startsWith('Aprendiendo'));
console.log('8. slice(0, 11):', sinEspacios.slice(0, 11));
console.log("9. replace('JavaScript', 'JS'):", sinEspacios.replace('JavaScript', 'JS')); 
console.log("10. padStart(25, '*'):", sinEspacios.padStart(25, '*')); 
console.log('Original intacta:', `"${frase}"`);
