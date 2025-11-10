function colorSemaforo(color)  {
  
  const colorNormalizado = color.toLowerCase();
  
    if (colorNormalizado === "verde") {
        return "Avanzar";
    } else if (colorNormalizado === "amarillo") {
        return "Precaución";
    } else if (colorNormalizado === "rojo") {
        return "Detenerse";
    } else {
        return "Color no válido";
    }
}

console.log(`Color: rojo -> ${colorSemaforo("rojo")}`);
console.log(`Color: verde -> ${colorSemaforo("verde")}`);
console.log(`Color: amarillo -> ${colorSemaforo("amarillo")}`);
console.log(`Color: Azul -> ${colorSemaforo("Azul")}`);
console.log(`Color: VERDE -> ${colorSemaforo("VERDE")}`);