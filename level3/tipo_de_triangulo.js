let a, b, c;
a = 1;
b = 9;
c = 0;

if (a === b && b === c) {
  console.log('Equilátero');
} else if (a === b || b === c || a === c) {
  console.log('Isósceles');
} else {
  console.log('Escaleno');
}