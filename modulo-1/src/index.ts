import {
    calcularMedia,
    calcularMediana,
    filtrarAtipicos
} from "./math-utils.js"; // Usamos extensión .js en lugar de .ts para que la importación funcione una vez compilado.

// Datos de prueba
const numeros: number[] = [-1000, 12, 14, 16, 18];

// Prueba de calcularMedia()
console.log("Media: ", calcularMedia(numeros));

// Prueba de calcularMediana()
console.log("Mediana: ", calcularMediana(numeros));

// Prueba de filtrarAtipicos()
console.log("Valores atíticpos: ", filtrarAtipicos(numeros, 3));

// Prueba de un límite inválido
try {
    console.log(filtrarAtipicos(numeros, -3));
} catch (error: unknown) {
    console.error(error instanceof Error ? error.message : "Error desconocido");
}

// Pruebas con un array vacío
const numerosVacio: number[] = [];

console.log("Media de array vacío: ", calcularMedia(numerosVacio));
console.log("Mediaana de array vacío: ", calcularMediana(numerosVacio));
console.log("Valores atípicos de un array vacío: ", filtrarAtipicos(numerosVacio, 3));

// Prueba de mediana con cantidad par de elementos
const numerosPares: number[] = [10, 20, 30, 40];

console.log("Mediana con cantidad par de números: ", calcularMediana(numerosPares));


