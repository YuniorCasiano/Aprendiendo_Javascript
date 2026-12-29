function saludar(nombre = "Invitado", edad) {
    console.log(`Hola, ${nombre}, ¿cómo estás? Tienes ${edad} años.`);
}

saludar(); // Imprime: Hola, Invitado, ¿cómo estás?
saludar("Alice"); // Imprime: Hola, Alice, ¿cómo estás?
saludar("Bob"); // Imprime: Hola, Bob, ¿cómo estás?
saludar("Charlie"); // Imprime: Hola, Charlie, ¿cómo estás?
saludar("David"); // Imprime: Hola, David, ¿cómo estás?