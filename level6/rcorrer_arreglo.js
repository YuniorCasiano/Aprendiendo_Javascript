const nombres = ["Juan", "María", "Pedro", "Ana", "Luis"];

for (let i = 0; i < nombres.length; i++) {
  console.log(nombres[i]);
}

for (const nombre of nombres) {
  console.log(nombre);
}