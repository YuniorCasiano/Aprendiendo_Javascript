const valores = [0, 1, '', 'a', [], {}, null, undefined, NaN];

for (const valor of valores) {
  if (valor) {
    console.log(valor, '→ es truthy');
  } else {
    console.log(valor, '→ es falsy');
  }
}
