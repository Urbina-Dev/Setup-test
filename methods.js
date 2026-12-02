// ============================================================
// NIVEL 2: JAVASCRIPT INTERMEDIO + ASINCRONÍA (lo que usarás en MERN)
// Cómo usarlo:
//   1. Escribe tu código dentro de cada función (TU CÓDIGO AQUÍ).
//   2. Corre:  node nivel-2-intermedio.js
//   3. Primero salen los ejercicios normales (✅/❌) y después los
//      asíncronos, porque tardan un poco. Al final verás tu puntaje.
// Secciones:
//   A (1-11)  Métodos de arreglos: reduce, find, every, some, flatMap...
//   B (12-17) Objetos modernos: spread, rest, ?. y ??, destructuring
//   C (18-21) Funciones: closures y funciones de orden superior
//   D (22-24) Manejo de errores: throw, try/catch, validaciones
//   E (25-31) Asincronía: Promesas, async/await, Promise.all, fetch
//   F (32)    Módulos (import/export), en archivos aparte
// Reglas: sin IA, sin copiar. Si te trabas 10 minutos, pasa al siguiente
// y anótalo. Los de la sección E son los MÁS importantes para MERN.
// ============================================================

let aprobados = 0;
let total = 0;
const cola = []; // pruebas asíncronas, se ejecutan al final

function reportar(nombre, ok, detalle = '') {
  total++;
  if (ok) aprobados++;
  console.log(`${ok ? '✅' : '❌'} ${nombre}${ok ? '' : detalle}`);
}

function probar(nombre, fn, esperado) {
  try {
    const obtenido = fn();
    const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
    reportar(nombre, ok, ` → obtuve ${JSON.stringify(obtenido)}, esperaba ${JSON.stringify(esperado)}`);
  } catch (e) {
    reportar(nombre, false, ` → lanzó un error: ${e.message}`);
  }
}

function probarError(nombre, fn, mensajeEsperado) {
  try {
    fn();
    reportar(nombre, false, ' → debía lanzar un error y no lo hizo');
  } catch (e) {
    reportar(nombre, e instanceof Error && e.message === mensajeEsperado, ` → el error fue "${e.message}", esperaba "${mensajeEsperado}"`);
  }
}

function probarAsync(nombre, fn, esperado) {
  cola.push(async () => {
    try {
      const obtenido = await fn();
      const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
      reportar(nombre, ok, ` → obtuve ${JSON.stringify(obtenido)}, esperaba ${JSON.stringify(esperado)}`);
    } catch (e) {
      reportar(nombre, false, ` → lanzó un error: ${e.message}`);
    }
  });
}

function probarAsyncError(nombre, fn, mensajeEsperado) {
  cola.push(async () => {
    try {
      await fn();
      reportar(nombre, false, ' → debía lanzar un error y no lo hizo');
    } catch (e) {
      reportar(nombre, e instanceof Error && e.message === mensajeEsperado, ` → el error fue "${e.message}", esperaba "${mensajeEsperado}"`);
    }
  });
}

// ============================================================
// SECCIÓN A: MÉTODOS DE ARREGLOS
// ============================================================

// ------------------------------------------------------------
// 1. reduce básico
// Suma todos los números del arreglo usando reduce. Vacío → 0.
// ------------------------------------------------------------
function sumar(numeros) {
  return numeros.reduce((acum, num)=> acum+=num, 0)
}
probar('1. sumar([1, 2, 3, 4])', () => sumar([1, 2, 3, 4]), 10);
probar('1. sumar([])', () => sumar([]), 0);

// ------------------------------------------------------------
// 2. reduce que construye un objeto
// Cuenta cuántas veces aparece cada elemento. Devuelve un objeto.
// Ejemplo: ['a', 'b', 'a'] → { a: 2, b: 1 }
// ------------------------------------------------------------
function contarOcurrencias(arr) {
    const result =  arr.reduce((acc, current)=>{
    if(acc[current]){
        acc[current]++
    }else{
        acc[current] = 1
    }

    return acc
  },{})

  //console.log(JSON.stringify(result, null, 2))
  //console.table(result)
  return result
  
}
probar('2. letras', () => contarOcurrencias(['a', 'b', 'a', 'c', 'a']), { a: 3, b: 1, c: 1 });
probar('2. vacío', () => contarOcurrencias([]), {});

// ------------------------------------------------------------
// 3. find
// Devuelve el elemento cuyo id coincida, o null si no existe.
// ------------------------------------------------------------
function buscarPorId(items, id) {
  const element = items.find(i=> i.id === id)
  if(element) return element

  return null
}
const items = [{ id: 1, n: 'x' }, { id: 2, n: 'y' }];
probar('3. existe', () => buscarPorId(items, 2), { id: 2, n: 'y' });
probar('3. no existe', () => buscarPorId(items, 9), null);

// ------------------------------------------------------------
// 4. every
// Devuelve true si TODAS las personas tienen 18 años o más.
// ------------------------------------------------------------
function todosAdultos(personas) {
  return personas.every(p=> p.edad >= 18)
}
probar('4. todos adultos', () => todosAdultos([{ edad: 20 }, { edad: 18 }]), true);
probar('4. hay un menor', () => todosAdultos([{ edad: 20 }, { edad: 17 }]), false);

// ------------------------------------------------------------
// 5. some
// Devuelve true si AL MENOS un usuario tiene rol 'admin'.
// ------------------------------------------------------------
function hayAdmin(usuarios) {
  return usuarios.some(u=> u.rol == 'admin')
}

probar('5. hay admin', () => hayAdmin([{ rol: 'user' }, { rol: 'admin' }]), true);
probar('5. no hay admin', () => hayAdmin([{ rol: 'user' }]), false);
probar('5. vacío', () => hayAdmin([]), false);

// ------------------------------------------------------------
// 6. flatMap
// Cada post tiene un arreglo `tags`. Devuelve UN solo arreglo con todos.
// ------------------------------------------------------------
function todosLosTags(posts) {
  return posts.flatMap(p=> p.tags)
}
probar(
  '6. tags',
  () => todosLosTags([{ tags: ['js', 'node'] }, { tags: ['react'] }, { tags: [] }]),
  ['js', 'node', 'react']
);

// ------------------------------------------------------------
// 7. Agrupar con reduce (muy usado en reportes y dashboards)
// Agrupa los NOMBRES de los productos por categoría.
// ------------------------------------------------------------
function agruparPorCategoria(productos) {
  return productos.reduce((acum, p)=>{
    if(acum[p.categoria]){
      acum[p.categoria] = [...acum[p.categoria], p.nombre]
    }else{
      acum[p.categoria] = [p.nombre]
    }
    return acum
  }, {})
}
probar(
  '7. agrupar',
  () =>
    agruparPorCategoria([
      { nombre: 'Pan', categoria: 'comida' },
      { nombre: 'Leche', categoria: 'comida' },
      { nombre: 'Lápiz', categoria: 'oficina' },
    ]),
  { comida: ['Pan', 'Leche'], oficina: ['Lápiz'] }
);

// ------------------------------------------------------------
// 8. Total de un carrito
// Suma precio * cantidad de cada producto. Carrito vacío → 0.
// ------------------------------------------------------------
function totalCarrito(carrito) {
  return carrito.reduce((acum, e)=>{
    acum += e.precio * e.cantidad

    return acum
  }, 0)
}
probar('8. carrito', () => totalCarrito([{ precio: 100, cantidad: 2 }, { precio: 50, cantidad: 1 }]), 250);
probar('8. vacío', () => totalCarrito([]), 0);

// ------------------------------------------------------------
// 9. Los 3 mayores (sin modificar el original)
// Devuelve los 3 números más grandes, de mayor a menor.
// Si hay menos de 3, devuelve los que haya.
// ------------------------------------------------------------
function top3(ventas) {
  if(ventas.length <3 ) return ventas.sort((a,b)=> b-a)
  let top3 = [...ventas].sort((a,b)=> b-a).slice(0, 3) 
  return top3
}
probar('9. top 3', () => top3([5, 1, 9, 7, 3]), [9, 7, 5]);
probar('9. menos de 3', () => top3([2, 8]), [8, 2]);
probar(
  '9. no modifica el original',
  () => {
    const v = [5, 1, 9];
    top3(v);
    return v;
  },
  [5, 1, 9]
);

// ------------------------------------------------------------
// 10. Paginación (lo vas a necesitar en tus APIs)
// Devuelve los elementos de la página indicada. Las páginas empiezan en 1.
// ------------------------------------------------------------
function paginar(arr, pagina, porPagina) {
  const start = (pagina - 1) * porPagina //Formulas ya descritas para offset pagination, paginacion por desplazamiento
  const end = start + porPagina
  const elementos =  arr.slice(start, end)
  return elementos
}
const diez = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // [1,2,3]
probar('10. página 2', () => paginar(diez, 2, 3), [4, 5, 6]);
probar('10. última página', () => paginar(diez, 4, 3), [10]);
probar('10. página inexistente', () => paginar(diez, 5, 3), []);

// ------------------------------------------------------------
// 11. Encadenar métodos
// De las personas, toma las mayores de edad (18+), ordena sus nombres
// alfabéticamente y devuelve solo los nombres. Pista: localeCompare.
// ------------------------------------------------------------
function nombresDeAdultos(personas) {
  const mayores = personas.filter(p=> p.edad >= 18).flatMap(p=> p.nombre).sort((a,b)=>a.localeCompare(b))
  return mayores
}
probar(
  '11. adultos ordenados',
  () =>
    nombresDeAdultos([
      { nombre: 'Zoe', edad: 20 },
      { nombre: 'Ana', edad: 30 },
      { nombre: 'Leo', edad: 12 },
    ]),
  ['Ana', 'Zoe']
);

// ============================================================
// SECCIÓN B: OBJETOS MODERNOS
// ============================================================

// ------------------------------------------------------------
// 12. Inmutabilidad con spread
// Devuelve un objeto NUEVO con la edad cambiada. No modifiques el original.
// ------------------------------------------------------------
function actualizarEdad(usuario, edad) {
  return {...usuario, edad}
}
probar('12. objeto nuevo', () => actualizarEdad({ nombre: 'Ana', edad: 20 }, 21), { nombre: 'Ana', edad: 21 });
probar(
  '12. original intacto',
  () => {
    const original = { nombre: 'Ana', edad: 20 };
    actualizarEdad(original, 21);
    return original;
  },
  { nombre: 'Ana', edad: 20 }
);

// ------------------------------------------------------------
// 13. Rest en desestructuración
// Devuelve el usuario SIN el campo password (nunca mandes passwords
// en una respuesta de API). Usa desestructuración con ...resto.
// ------------------------------------------------------------
function quitarPassword(usuario) {
  return {
    id:usuario.id,
    nombre: usuario.nombre
  }
}
probar('13. quita password', () => quitarPassword({ id: 1, nombre: 'Ana', password: '123' }), { id: 1, nombre: 'Ana' });
probar('13. solo password', () => quitarPassword({ password: 'x' }), {});

// ------------------------------------------------------------
// 14. Optional chaining (?.) y nullish coalescing (??)
// Devuelve la ciudad del usuario, o 'Sin ciudad' si no existe
// (usuario null, sin dirección, o sin ciudad).
// OJO: una ciudad '' (texto vacío) sí cuenta como valor y debe devolverse.
// ------------------------------------------------------------
function ciudadSegura(usuario) {
  return usuario?.direccion?.ciudad ?? 'Sin ciudad'
}
probar('14. con ciudad', () => ciudadSegura({ direccion: { ciudad: 'CDMX' } }), 'CDMX');
probar('14. sin dirección', () => ciudadSegura({}), 'Sin ciudad');
probar('14. usuario null', () => ciudadSegura(null), 'Sin ciudad');
probar('14. ciudad vacía', () => ciudadSegura({ direccion: { ciudad: '' } }), '');

// ------------------------------------------------------------
// 15. Object.entries y Object.fromEntries
// Intercambia claves por valores: { a: 'x' } → { x: 'a' }
// ------------------------------------------------------------
function invertirObjeto(obj) {
  //console.log(obj)
  const newObject = Object.entries(obj).map(e=> [e[1], e[0]])
  return Object.fromEntries(newObject)

}
probar('15. letras', () => invertirObjeto({ a: 'x', b: 'y' }), { x: 'a', y: 'b' });
probar('15. números como valores', () => invertirObjeto({ uno: 1, dos: 2 }), { 1: 'uno', 2: 'dos' });
probar('15. vacío', () => invertirObjeto({}), {});

// ------------------------------------------------------------
// 16. Combinar configuraciones
// Devuelve un objeto con los valores por defecto, pisados por los
// personalizados. No modifiques ninguno de los dos objetos.
// ------------------------------------------------------------
function combinarConfig(defaults, custom) {
  return{
    ...defaults,
    ...custom
  }
}
probar('16. combina', () => combinarConfig({ puerto: 3000, debug: false }, { debug: true }), { puerto: 3000, debug: true });
probar(
  '16. no modifica defaults',
  () => {
    const d = { puerto: 3000 };
    combinarConfig(d, { puerto: 8080 });
    return d;
  },
  { puerto: 3000 }
);

// ------------------------------------------------------------
// 17. Desestructuración en los parámetros
// Recibe UN objeto { nombre, edad, direccion: { ciudad } } y devuelve
// "<nombre> (<edad>) vive en <ciudad>". Si no hay edad, usa 18.
// Debes desestructurar directamente en los paréntesis de la función.
// ------------------------------------------------------------
function presentar({nombre, edad, direccion:{ciudad}}) {
  return `${nombre} (${edad??'18'}) vive en ${ciudad}` 
}
probar('17. completo', () => presentar({ nombre: 'Ana', edad: 30, direccion: { ciudad: 'CDMX' } }), 'Ana (30) vive en CDMX');
probar('17. edad por defecto', () => presentar({ nombre: 'Leo', direccion: { ciudad: 'GDL' } }), 'Leo (18) vive en GDL');

// ============================================================
// SECCIÓN C: FUNCIONES, CLOSURES Y ORDEN SUPERIOR
// ============================================================

// ------------------------------------------------------------
// 18. Closure: estado privado
// Devuelve un objeto con tres funciones: incrementar(), decrementar()
// y valor(). El número vive "escondido" dentro de la función.
// Cada contador debe ser independiente. Valor inicial por defecto: 0.
// ------------------------------------------------------------
function crearContador(inicial = 0) {
  return{
    incrementar(){
      inicial++
    },
    decrementar(){
      inicial--
    },
    valor(){
      return inicial
    }
  }
}
probar(
  '18. contador con inicial',
  () => {
    const c = crearContador(5);
    c.incrementar();
    c.incrementar();
    c.decrementar();
    return c.valor();
  },
  6
);
probar(
  '18. contadores independientes',
  () => {
    const a = crearContador();
    const b = crearContador(10);
    a.incrementar();
    return [a.valor(), b.valor()];
  },
  [1, 10]
);

// ------------------------------------------------------------
// 19. Función que devuelve funciones
// crearMultiplicador(2) devuelve una función que multiplica por 2.
// ------------------------------------------------------------
function crearMultiplicador(factor) {
  return (number)=> factor*number
}
probar(
  '19. doble y triple',
  () => {
    const doble = crearMultiplicador(2);
    const triple = crearMultiplicador(3);
    return [doble(5), triple(5)];
  },
  [10, 15]
);

// ------------------------------------------------------------
// 20. Una sola vez
// Recibe una función y devuelve otra que ejecuta la original solo
// la PRIMERA vez. Las siguientes veces devuelve el mismo resultado
// sin volver a ejecutarla. (Idea usada para inicializar conexiones.)
// ------------------------------------------------------------
function unaVez(fn) {
  let ejecutada = false
  let value = 0

  return ()=>{
    if(!ejecutada){
      value = fn()
      ejecutada = true
    }
    return value
  }

}
probar(
  '20. ejecuta una sola vez',
  () => {
    let llamadas = 0;
    const f = unaVez(() => {
      llamadas++;
      return 42;
    });
    const r1 = f();
    const r2 = f();
    return [r1, r2, llamadas];
  },
  [42, 42, 1]
);

// ------------------------------------------------------------
// 21. pipe (así funcionan los middlewares de Express)
// pipe(f, g, h) devuelve una función que aplica f, luego g, luego h
// al valor, de izquierda a derecha. Sin funciones, devuelve el valor igual.
// Pista: parámetros rest (...funciones) y reduce.
// ------------------------------------------------------------
function pipe(...funciones) {
  return (valor)=>{
    return funciones.reduce((acum, f)=>{
      return f(acum)
    }, valor)
  }
}
probar('21. suma y multiplica', () => {
  return pipe(
    (x) => x + 1,
    (x) => x * 2
  )(3)
}, 8);
probar('21. textos', () => pipe((s) => s.trim(), (s) => s.toUpperCase())('  hola '), 'HOLA');
probar('21. sin funciones', () => pipe()(5), 5);

// ============================================================
// SECCIÓN D: MANEJO DE ERRORES
// ============================================================

// ------------------------------------------------------------
// 22. throw
// Divide a entre b. Si b es 0, lanza un Error con el mensaje
// 'No se puede dividir entre cero'.
// ------------------------------------------------------------
function dividir(a, b) {
  //let result = a/b
  if(b==0) throw new Error('No se puede dividir entre cero')
  return a/b
}
probar('22. 10 / 2', () => dividir(10, 2), 5);
probarError('22. entre cero', () => dividir(1, 0), 'No se puede dividir entre cero');

// ------------------------------------------------------------
// 23. try / catch
// Convierte un texto JSON a objeto con JSON.parse. Si el texto no es
// JSON válido, devuelve null en vez de romper el programa.
// ------------------------------------------------------------
function parsearJSONSeguro(texto) {
  try{
    return JSON.parse(texto)
  }catch{
    return null
  }
}
probar('23. objeto', () => parsearJSONSeguro('{"a":1}'), { a: 1 });
probar('23. arreglo', () => parsearJSONSeguro('[1,2]'), [1, 2]);
probar('23. inválido', () => parsearJSONSeguro('esto no es json'), null);

// ------------------------------------------------------------
// 24. Validación (muy común en backend)
// Recibe { nombre, email, edad } y devuelve un arreglo con los errores,
// en ESTE orden y con ESTOS mensajes exactos:
//   nombre vacío o solo espacios → 'El nombre es obligatorio'
//   email sin '@'                → 'Email inválido'
//   edad que no sea número o sea negativa → 'Edad inválida'
// Si todo está bien, devuelve [].
// ------------------------------------------------------------
function validarUsuario(usuario) {
  const{nombre, email,edad} = usuario
  let errors = []
  if(!nombre || nombre.trim().length==0) {
    errors.push("El nombre es obligatorio")
  }
  if(!email.includes("@")){
    errors.push("Email inválido")
  }
  if(edad <= 0 || typeof(edad)!=='number' ) errors.push("Edad inválida")
  return errors
}
probar('24. válido', () => validarUsuario({ nombre: 'Ana', email: 'ana@mail.com', edad: 25 }), []);
probar('24. nombre vacío', () => validarUsuario({ nombre: '  ', email: 'a@b.com', edad: 20 }), ['El nombre es obligatorio']);
probar('24. dos errores', () => validarUsuario({ nombre: 'Ana', email: 'ana', edad: -1 }), ['Email inválido', 'Edad inválida']);
probar('24. edad como texto', () => validarUsuario({ nombre: 'Leo', email: 'leo@x.com', edad: 'veinte' }), ['Edad inválida']);

// ============================================================
// SECCIÓN E: ASINCRONÍA (la más importante para MERN)
// No modifiques estas tres piezas, simulan una base de datos lenta.
// ============================================================
const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const BD_USUARIOS = {
  1: { id: 1, nombre: 'Ana' },
  2: { id: 2, nombre: 'Luis' },
  3: { id: 3, nombre: 'Eva' },
  4: { id: 4, nombre: 'Pablo' },
};

function buscarUsuarioEnBD(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuario = BD_USUARIOS[id];
      if (usuario) resolve(usuario);
      else reject(new Error(`Usuario ${id} no encontrado`));
    }, 50);
  });
}

cola.push(async () => console.log('\n--- Ejercicios asíncronos ---'));

// ------------------------------------------------------------
// 25. Predice el orden de la salida (event loop)
// ANTES de correr, escribe en un papel en qué orden saldrán las letras
// A, B, C, D, E, F, G. Después corre el archivo y compara.
// (No hay nada que programar aquí, es entender cómo piensa JavaScript.)
// ------------------------------------------------------------
cola.push(async () => {
  console.log('--- Ejercicio 25: predicción ---');
  console.log('A');
  setTimeout(() => console.log('B'), 0);
  Promise.resolve().then(() => console.log('C'));
  console.log('D'); // A, D, E, G, C, F, B
  async function f() {
    console.log('E');
    await null;
    console.log('F');
  }
  f();
  console.log('G');
  await esperar(100);
  console.log('--- fin del ejercicio 25 ---');
});

// ------------------------------------------------------------
// 26. async / await
// Devuelve el NOMBRE del usuario con ese id usando buscarUsuarioEnBD.
// Si el usuario no existe, deja que el error se propague (no lo captures).
// ------------------------------------------------------------
async function obtenerNombre(id) {
  const result = await buscarUsuarioEnBD(id)
  return result.nombre
}
probarAsync('26. id 1', () => obtenerNombre(1), 'Ana');
probarAsync('26. id 3', () => obtenerNombre(3), 'Eva');
probarAsyncError('26. id inexistente propaga el error', () => obtenerNombre(99), 'Usuario 99 no encontrado');

// ------------------------------------------------------------
// 27. try / catch con async
// Igual que el anterior, pero si el usuario no existe devuelve 'Desconocido'.
// ------------------------------------------------------------
async function obtenerNombreSeguro(id) {
  try {
    const result = await buscarUsuarioEnBD(id)
    return result.nombre
  } catch (error) {
    return "Desconocido"
  }
}
probarAsync('27. existe', () => obtenerNombreSeguro(2), 'Luis');
probarAsync('27. no existe', () => obtenerNombreSeguro(99), 'Desconocido');

// ------------------------------------------------------------
// 28. Promise.all (peticiones en paralelo)
// Recibe un arreglo de ids y devuelve el arreglo de nombres, en el
// mismo orden. Las búsquedas deben hacerse EN PARALELO: con 4 ids debe
// tardar cerca de 50 ms, no 200 ms. Pista: map + Promise.all.
// ------------------------------------------------------------
async function obtenerNombres(ids) {
  const promesas = ids.map(id=> obtenerNombreSeguro(id))
  const results = await Promise.all(promesas)
  //console.log(results)
  return results
}
probarAsync('28. nombres', () => obtenerNombres([1, 2, 3, 4]), ['Ana', 'Luis', 'Eva', 'Pablo']);
probarAsync(
  '28. en paralelo (menos de 120 ms)',
  async () => {
    const inicio = Date.now();
    const r = await obtenerNombres([1, 2, 3, 4]);
    return Array.isArray(r) && r.length === 4 && Date.now() - inicio < 120;
  },
  true
);

// ------------------------------------------------------------
// 29. Reintentos
// Ejecuta fn() (una función async). Si falla, la vuelve a intentar
// hasta `intentos` veces en total. Si alguno funciona, devuelve su
// resultado. Si fallan todos, lanza el ÚLTIMO error.
// (Se usa para llamadas de red que a veces fallan.)
// ------------------------------------------------------------
async function conReintentos(fn, intentos) {
  //let tries = 0
  let lastError
  for (let tries = 0; tries < intentos; tries++) {
    try {
      const result = await fn()
      //console.log(result)
      return result
    } catch (error) {
      lastError = error
    }
  }

  throw lastError
}
probarAsync(
  '29. reintenta hasta tener éxito',
  async () => {
    let n = 0;
    const r = await conReintentos(async () => {
      n++;
      if (n < 3) throw new Error('fallo ' + n);
      return 'ok';
    }, 5);
    return [r, n];
  },
  ['ok', 3]
);
probarAsyncError(
  '29. se rinde tras los intentos',
  () =>
    conReintentos(async () => {
      throw new Error('fallo siempre');
    }, 2),
  'fallo siempre'
);

// ------------------------------------------------------------
// 30. Promise.allSettled
// Recibe ids y devuelve un arreglo con el nombre de cada uno, o null
// si ese usuario no existe. Una falla NO debe tumbar las demás.
// ------------------------------------------------------------
async function nombresOpcionales(ids) {
  const promises = ids.map(id=> obtenerNombre(id))
  const results = await Promise.allSettled(promises)
  
  //return names.map(r=> r.value ?? null)
  return results.map(r=> r.status='fulfilled'? r.value: null)
}
probarAsync('30. mezcla de existentes e inexistentes', () => nombresOpcionales([1, 99, 2]), ['Ana', null, 'Luis']);

// ------------------------------------------------------------
// 31. fetch real (necesita internet)
// Haz una petición GET a https://jsonplaceholder.typicode.com/users
// 1. Si response.ok es false, lanza new Error(`HTTP ${response.status}`)
// 2. Convierte la respuesta con response.json()
// 3. Devuelve un arreglo con solo el campo `name` de cada usuario
// ------------------------------------------------------------
async function obtenerNombresDeAPI() {
  const result = await fetch(`https://jsonplaceholder.typicode.com/users`)
  const data = await result.json()
  return data.map(u=> u.name)
}
probarAsync(
  '31. fetch a la API',
  async () => {
    const nombres = await obtenerNombresDeAPI();
    return [Array.isArray(nombres) ? nombres.length : null, nombres?.[0]];
  },
  [10, 'Leanne Graham']
);

// ============================================================
// SECCIÓN F: MÓDULOS (ejercicio 32, hazlo en archivos aparte)
// ============================================================
// 32. En tu carpeta crea estos archivos y haz que funcionen:
//   a) package.json con  "type": "module"  (npm init -y y agrégalo)
//   b) utils.js que EXPORTE (con nombre) dos funciones: sumar y restar,
//      y un export default con una función saludar(nombre)
//   c) main.js que las IMPORTE y las use con console.log
//   d) Córrelo con:  node main.js
// Pregúntate: ¿qué diferencia hay entre export nombrado y export default?
// Cuando lo logres, pégame tu utils.js y main.js.
// ============================================================

(async () => {
  for (const tarea of cola) await tarea();
  console.log(`\nResultado: ${aprobados}/${total} pruebas correctas`);
})();