// ============================================================
// NIVEL 1: FUNDAMENTOS DE JAVASCRIPT
// Cómo usarlo:
//   1. Escribe tu código dentro de cada función (donde dice TU CÓDIGO AQUÍ).
//   2. Corre el archivo:  node nivel-1-basicos.js
//   3. Verás ✅ (correcto) o ❌ (con lo que obtuviste vs. lo esperado).
// Reglas: sin IA, sin copiar. Si te trabas 5 minutos, pasa al siguiente
// y anota cuál no te salió.
// ============================================================

let aprobados = 0;
let total = 0;

function probar(nombre, obtenido, esperado) {
  total++;
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  if (ok) aprobados++;
  console.log(
    `${ok ? "✅" : "❌"} ${nombre}` +
      (ok
        ? ""
        : ` → obtuve ${JSON.stringify(obtenido)}, esperaba ${JSON.stringify(esperado)}`),
  );
}

// ------------------------------------------------------------
// 1. Template literals
// Devuelve el texto "Hola, <nombre>!" usando template literals (backticks).
// ------------------------------------------------------------
function saludar(nombre) {
  return `Hola, ${nombre}!`;
}
probar("1. saludar Ana", saludar("Ana"), "Hola, Ana!");
probar("1. saludar Luis", saludar("Luis"), "Hola, Luis!");

// ------------------------------------------------------------
// 2. Operadores y booleanos
// Devuelve true si el número es par, false si es impar.
// ------------------------------------------------------------
function esPar(n) {
  return n % 2 == 0;
}
probar("2. esPar(4)", esPar(4), true);
probar("2. esPar(7)", esPar(7), false);
probar("2. esPar(0)", esPar(0), true);

// ------------------------------------------------------------
// 3. Condicionales
// Devuelve el mayor de tres números (puedes usar if, o Math.max).
// ------------------------------------------------------------
function mayorDeTres(a, b, c) {
  return Math.max(a, b, c);
}
probar("3. mayorDeTres(3, 9, 5)", mayorDeTres(3, 9, 5), 9);
probar("3. mayorDeTres(10, 2, 7)", mayorDeTres(10, 2, 7), 10);
probar("3. mayorDeTres(-1, -5, -3)", mayorDeTres(-1, -5, -3), -1);

// ------------------------------------------------------------
// 4. typeof y sus rarezas
// Devuelve el tipo del valor como texto. OJO: typeof devuelve 'object'
// para arreglos y para null. Aquí quiero 'array' y 'null' en esos casos.
// ------------------------------------------------------------
function tipoDe(valor) {
  const value = typeof valor;
  if (value == "object") return "null";

  return value.toString();
}
probar("4. tipoDe(5)", tipoDe(5), "number");
probar("4. tipoDe('hola')", tipoDe("hola"), "string");
probar("4. tipoDe(true)", tipoDe(true), "boolean");
probar("4. tipoDe(undefined)", tipoDe(undefined), "undefined");
probar("4. tipoDe([])", tipoDe([]), "array");
probar("4. tipoDe(null)", tipoDe(null), "null");
probar("4. tipoDe({})", tipoDe({}), "object");

// ------------------------------------------------------------
// 5. if / else if / else
// menos de 12 → 'niño' | menos de 18 → 'adolescente'
// menos de 65 → 'adulto' | 65 o más → 'adulto mayor'
// ------------------------------------------------------------
function clasificarEdad(edad) {
  if (edad < 12) return "niño";
  else if (edad >= 12 && edad < 18) return "adolescente";
  else if (edad < 65) return "adulto";
  else return "adulto mayor";
}
probar("5. edad 5", clasificarEdad(5), "niño");
probar("5. edad 12", clasificarEdad(12), "adolescente");
probar("5. edad 17", clasificarEdad(17), "adolescente");
probar("5. edad 18", clasificarEdad(18), "adulto");
probar("5. edad 64", clasificarEdad(64), "adulto");
probar("5. edad 65", clasificarEdad(65), "adulto mayor");

// ------------------------------------------------------------
// 6. switch
// Recibe un número del 1 al 7 y devuelve el día: 1 = 'lunes' ... 7 = 'domingo'.
// Cualquier otro valor devuelve 'inválido'. Usa switch.
// ------------------------------------------------------------
function nombreDia(n) {
  switch (n) {
    case 1:
      return "lunes";
      break;
    case 2:
      return "martes";
      break;
    case 3:
      return "miercoles";
      break;
    case 4:
      return "jueves";
      break;
    case 5:
      return "viernes";
      break;
    case 6:
      return "sabado";
      break;
    case 7:
      return "domingo";
      break;
    default:
      return "inválido";
  }
}
probar("6. nombreDia(1)", nombreDia(1), "lunes");
probar("6. nombreDia(7)", nombreDia(7), "domingo");
probar("6. nombreDia(9)", nombreDia(9), "inválido");

// ------------------------------------------------------------
// 7. Ciclo for
// Devuelve la suma de todos los números de 1 hasta n. Usa un for.
// ------------------------------------------------------------
function sumarHasta(n) {
  let total = 0;
  for(let i = 1; i<=n; i++){
    total+=i
  }
  return total
}
probar("7. sumarHasta(5)", sumarHasta(5), 15);
probar("7. sumarHasta(10)", sumarHasta(10), 55);
probar("7. sumarHasta(1)", sumarHasta(1), 1);

// ------------------------------------------------------------
// 8. Strings: recorrer caracteres
// Cuenta las vocales (a, e, i, o, u) de un texto, sin importar mayúsculas.
// Los textos de prueba no llevan acentos.
// ------------------------------------------------------------
function contarVocales(texto) {
  const formatedText = texto.toLowerCase()
  let vowels = 0;

  /*  const splitText = formatedText.split('')
  let vowels = 0;
  for(let l = 0; l< splitText.length; l++){
    if(splitText[l]=='a' ||splitText[l]=='e' || splitText[l]=='i' || splitText[l]=='o' || splitText[l]== 'u') vowels ++;
  }
  return vowels */
  for(let l = 0; l<formatedText.length; l++){
    if('aeiou'.includes(formatedText[l])) vowels++
  }
  return vowels
}
probar("8. 'programacion'", contarVocales("programacion"), 5);
probar("8. 'JAVASCRIPT'", contarVocales("JAVASCRIPT"), 3);
probar("8. 'xyz'", contarVocales("xyz"), 0);

// ------------------------------------------------------------
// 9. Métodos de string y arreglo encadenados
// Invierte un texto. Pista: split, reverse, join.
// ------------------------------------------------------------
function invertirTexto(texto) {
  const inveredText = texto.split('').reverse().join('');
  return inveredText
}
probar("9. 'hola'", invertirTexto("hola"), "aloh");
probar("9. 'JavaScript'", invertirTexto("JavaScript"), "tpircSavaJ");
probar("9. ''", invertirTexto(""), "");

// ------------------------------------------------------------
// 10. Palíndromos
// Devuelve true si el texto se lee igual al derecho y al revés,
// ignorando mayúsculas y espacios.
// ------------------------------------------------------------
function esPalindromo(texto) {
  const formattedText = texto.toLowerCase().replaceAll(" ","")
  const reversedText = formattedText.split("").reverse().join("")

  if(reversedText === formattedText) return true

  return false
}
probar("10. 'Anita lava la tina'", esPalindromo("Anita lava la tina"), true);
probar("10. 'Somos o no somos'", esPalindromo("Somos o no somos"), true);
probar("10. 'Ana'", esPalindromo("Ana"), true);
probar("10. 'hola'", esPalindromo("hola"), false);

// ------------------------------------------------------------
// 11. FizzBuzz (clásico de entrevistas)
// Devuelve un arreglo del 1 al n donde:
//   múltiplos de 3 → 'Fizz' | múltiplos de 5 → 'Buzz'
//   múltiplos de 3 y 5 → 'FizzBuzz' | los demás → el número
// ------------------------------------------------------------
function fizzBuzz(n) {
  const result = []
  for(let num = 1; num<=n; num++){
    if(num %3==0 && num%5==0) result.push("FizzBuzz")
    else if(num%3==0) result.push("Fizz")
    else if(num%5==0) result.push("Buzz")
    else result.push(num)
  }
  return result
}
probar("11. fizzBuzz(5)", fizzBuzz(5), [1, 2, "Fizz", 4, "Buzz"]);
probar("11. fizzBuzz(15)", fizzBuzz(15), [
  1,
  2,
  "Fizz",
  4,
  "Buzz",
  "Fizz",
  7,
  8,
  "Fizz",
  "Buzz",
  11,
  "Fizz",
  13,
  14,
  "FizzBuzz",
]);

// ------------------------------------------------------------
// 12. Promedio
// Devuelve el promedio de un arreglo de números.
// Si el arreglo está vacío, devuelve 0.
// ------------------------------------------------------------
function promedio(numeros) {
  let sum = 0;
  if(numeros.length>0) {
    numeros.forEach(num => sum+=num);
    return sum/numeros.length
  } 
  return 0
}
probar("12. promedio([2, 4, 6])", promedio([2, 4, 6]), 4);
probar("12. promedio([10])", promedio([10]), 10);
probar("12. promedio([1, 2])", promedio([1, 2]), 1.5);
probar("12. promedio([])", promedio([]), 0);

// ------------------------------------------------------------
// 13. Buscar el máximo con un ciclo
// Devuelve el mayor número de un arreglo SIN usar Math.max.
// ------------------------------------------------------------
function maximo(numeros) {
  if(numeros.length==0) return undefined

  let maxNumber = numeros[0];
  numeros.forEach(num=>{
    if(num > maxNumber) maxNumber = num
  })
  return maxNumber
}
probar("13. maximo([3, 9, 2])", maximo([3, 9, 2]), 9);
probar("13. maximo([-5, -1, -8])", maximo([-5, -1, -8]), -1);
probar("13. maximo([7])", maximo([7]), 7);

// ------------------------------------------------------------
// 14. Truthy y falsy
// Cuenta cuántos valores "verdaderos" (truthy) hay en el arreglo.
// Recuerda cuáles son falsy: false, 0, '', null, undefined, NaN.
// ------------------------------------------------------------
function contarVerdaderos(valores) {
  let count = 0;
  for(const v of valores){
   /*  if(v!==null && v!==undefined && v!==0 && v!=='' && !Number.isNaN(v) && v!==false) count ++ */
   if(Boolean(v)) count ++
  }

  return count
}
probar(
  "14. mezcla de valores",
  contarVerdaderos([0, 1, "", "a", null, undefined, [], {}, NaN, false]),
  4,
);

// ------------------------------------------------------------
// 15. Predice antes de correr (comparaciones y coerción)
// ANTES de ejecutar, escribe en un papel qué crees que imprime cada línea.
// Luego corre el archivo y compara. Anota cuáles fallaste.
// ------------------------------------------------------------
console.log("--- Ejercicio 15: predicciones ---"); 
console.log(0 == "0"); //true
console.log(0 === "0"); //False
console.log(null == undefined); //true
console.log(null === undefined); //False
console.log("5" + 3); //53
console.log("5" - 3); //2
console.log(typeof NaN); //undefined
console.log(NaN === NaN); //false
console.log(0.1 + 0.2 === 0.3); //true
console.log("--- fin del ejercicio 15 ---");

// ------------------------------------------------------------
// 16. Parámetros por defecto
// Devuelve "Hola, <nombre>!". Si no se pasa nombre, usa 'invitado'.
// Debes usar un parámetro por defecto en la firma de la función.
// ------------------------------------------------------------
function saludarConDefecto(nombre = 'invitado') {
  return `Hola, ${nombre}!`
}
probar("16. sin nombre", saludarConDefecto(), "Hola, invitado!");
probar("16. 'Eva'", saludarConDefecto("Eva"), "Hola, Eva!");

// ------------------------------------------------------------
// 17. Manipular texto
// Devuelve el texto con la primera letra en mayúscula y el resto en minúscula.
// ------------------------------------------------------------
function capitalizar(texto) {
  let formattedText = texto.toLowerCase()
  formattedText = formattedText.split("")

  if(formattedText.length==0) return ""

  formattedText[0] = formattedText[0].toUpperCase()
  
  return formattedText.join("")
}
probar("17. 'hOLA'", capitalizar("hOLA"), "Hola");
probar("17. 'javascript'", capitalizar("javascript"), "Javascript");
probar("17. ''", capitalizar(""), "");

// ------------------------------------------------------------
// 18. Contar palabras (cuidado con los espacios extra)
// Cuenta las palabras de un texto. Ojo: ''.split(' ') da [''] (longitud 1).
// ------------------------------------------------------------
function contarPalabras(texto) {
  const words = texto.trim().split(" ").filter(e=> e!=='')
  return words.length
}
probar("18. '  hola   mundo  '", contarPalabras("  hola   mundo  "), 2);
probar("18. 'JavaScript es genial'", contarPalabras("JavaScript es genial"), 3);
probar("18. ''", contarPalabras(""), 0);

// ------------------------------------------------------------
// 19. Crear objetos
// Devuelve un objeto con: nombre, edad y esMayor (true si edad >= 18).
// Respeta ese orden de propiedades.
// ------------------------------------------------------------
function crearPersona(nombre, edad) {
  const person = {
    nombre, 
    edad,
    esMayor: edad>=18 
  }
  return person
}
probar("19. Ana, 20", crearPersona("Ana", 20), {
  nombre: "Ana",
  edad: 20,
  esMayor: true,
});
probar("19. Leo, 15", crearPersona("Leo", 15), {
  nombre: "Leo",
  edad: 15,
  esMayor: false,
});

// ------------------------------------------------------------
// 20. Recorrer objetos
// Suma todos los valores numéricos de un objeto.
// Pista: Object.values.
// ------------------------------------------------------------
function sumarValores(obj) {
  if(Object.values.length==0) return []
  
  let counter = 0;
  for(const value of Object.values(obj)){
    counter += value
  }
  return counter
}
probar("20. {a:1, b:2, c:3}", sumarValores({ a: 1, b: 2, c: 3 }), 6);
probar("20. {}", sumarValores({}), 0);
probar("20. {x:10, y:-4}", sumarValores({ x: 10, y: -4 }), 6);

// ------------------------------------------------------------
// 21. Set (quitar duplicados)
// Devuelve un arreglo nuevo sin elementos repetidos, conservando el orden.
// ------------------------------------------------------------
function eliminarDuplicados(arr) {
  const uniqueNumbers = new Set(arr)
  return [...uniqueNumbers]
}
probar("21. [1, 2, 2, 3, 1]", eliminarDuplicados([1, 2, 2, 3, 1]), [1, 2, 3]);
probar("21. ['a', 'b', 'a']", eliminarDuplicados(["a", "b", "a"]), ["a", "b"]);
probar("21. []", eliminarDuplicados([]), []);

// ------------------------------------------------------------
// 22. Generar arreglos
// Devuelve un arreglo con los números de inicio a fin (inclusive).
// Si inicio es mayor que fin, devuelve [].
// ------------------------------------------------------------
function rango(inicio, fin) {
  const range = []
  for(let start = inicio; start<=fin; start++){
    range.push(start)
  }
   
  return range
}
probar("22. rango(1, 5)", rango(1, 5), [1, 2, 3, 4, 5]);
probar("22. rango(3, 3)", rango(3, 3), [3]);
//probar("22. rango(3, 3)", rango(10, 34), [3]);
probar("22. rango(5, 1)", rango(5, 1), []);

// ------------------------------------------------------------
// 23. map
// Devuelve un arreglo nuevo con cada nombre en MAYÚSCULAS.
// ------------------------------------------------------------
function nombresEnMayuscula(nombres) {
  const capitalizedNames = nombres.map(n=> n.toUpperCase())
  return capitalizedNames
}
probar("23. ana, luis", nombresEnMayuscula(["ana", "luis"]), ["ANA", "LUIS"]);
probar("23. []", nombresEnMayuscula([]), []);

// ------------------------------------------------------------
// 24. sort y mutación
// Devuelve una COPIA ordenada de menor a mayor, sin modificar el original.
// Trampa: sort() sin función compara como texto ([10, 9, 1] queda [1, 10, 9]).
// ------------------------------------------------------------
function ordenarNumeros(numeros) {
  const numbersCopy = [...numeros]
  return numbersCopy.sort((a,b)=> a-b)
}
probar(
  "24. ordena bien",
  ordenarNumeros([10, 9, 1, 100, 25]),
  [1, 9, 10, 25, 100],
);
const original = [3, 1, 2];
ordenarNumeros(original);
probar("24. no modifica el original", original, [3, 1, 2]);

// ------------------------------------------------------------
console.log(`\nResultado: ${aprobados}/${total} pruebas correctas`);
