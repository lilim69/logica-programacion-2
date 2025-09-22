let celsius; 

do {
  let input = prompt("Hola, por favor ingresa la temperatura en grados Celsius:");

  // validacion campo vacio
  if (input === null || input.trim() === "") {
    alert("Lo siento, no puedes dejar el campo vacio.");
    celsius = null;
    continue; 
  }

  celsius = Number(input);

  // validacion
  if (isNaN(celsius)) {
    alert("Lo siento, debes ingresar un valor numerico.");
    celsius = null; 
  }

} while (celsius === null);

// conversion
let fahrenheit = (celsius * 9/5) + 32;
let kelvin = celsius + 273.15;

console.log("Grados Kelvin: " + kelvin.toFixed(2));
console.log("Grados Fahrenheit: " + fahrenheit.toFixed(2));

document.write("<h3>Resultados</h3>");
document.write("<p>Grados Kelvin: " + kelvin.toFixed(2) + "</p>");
document.write("<p>Grados Fahrenheit: " + fahrenheit.toFixed(2) + "</p>");
