// 1. Arrays: de este arreglo, saca los números pares y elévalos al cuadrado.
// Resultado esperado: [4, 16, 36]
let numeros = [1, 2, 3, 4, 5, 6];
const pares = numeros.filter(n=>n%2===0)
console.log(pares.map(e=> e*e))

// 2. Desestructuración: saca `nombre` y `ciudad` en dos variables
// usando desestructuración (sin escribir usuario.nombre).
const usuario = {
  nombre: 'Ana',
  edad: 25,
  direccion: { ciudad: 'CDMX', cp: '06600' },
};

const {nombre, direccion:{ciudad}} = usuario
console.log(nombre, ciudad)

// 3. reduce: calcula el total de los precios.
// Resultado esperado: 450
const precios = [100, 250, 100];
//const resultado = precios.reduce()

// 4. Spread: crea un nuevo objeto igual a `usuario` pero con edad 26,
// sin modificar el original.
const usuarioNuevo = {...usuario}
console.log(usuarioNuevo)

// 5. Async/await: crea una función `esperar(ms)` que devuelva una Promesa
// que se resuelva después de `ms` milisegundos. Luego escribe una función
// async que imprima "inicio", espere 1 segundo y luego imprima "fin".

// 6. fetch: obtén la lista de https://jsonplaceholder.typicode.com/users
// e imprime solo los nombres (campo `name`) de cada usuario.
// Usa async/await y try/catch.