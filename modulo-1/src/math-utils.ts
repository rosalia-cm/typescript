/**
 * Calcula la media aritmética de un array de números.
 * 
 * @param numeros - Array de números.
 * @returns La media aritmética o null si el array está vacío.
 */
export function calcularMedia(numeros: number[]): number | null {
    if (numeros.length === 0) {
        return null;
    }

    const suma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);

    return suma / numeros.length;
}

/**
 * Calcula la mediana de un array de números.
 * 
 * @param numeros - Array de números.
 * @returns La mediana o null si el array está vacío.
 */
export function calcularMediana (numeros: number[]): number | null {
    if (numeros.length === 0) {
        return null;
    }

    const ordenados = [...numeros].sort((a,b) => a - b);
    const mitad = Math.floor(ordenados.length / 2);
    
    if (ordenados.length % 2 !== 0) {
        return ordenados [mitad] ?? null; // Si contiene un número lo devuelve, si devuelve undefined, devuelve null.
    }

    const izquierda = ordenados [mitad - 1];
    const derecha = ordenados [mitad];

    // Type narrowing: comprobamos que ninguno de los números es undefined para poder hacer la operación con seguridad.
    if (izquierda === undefined || derecha === undefined) {
        return null;
    }
    return (izquierda + derecha) / 2;

}

/**
 * Filtrar los valores que se alejan de la media más del límite indicado.
 * 
 * @param numeros - Array de números.
 * @param limite - Distancia máxima permitida respecto a la media.
 * @returns Array con los números que cumplen el límite. 
 */
export function filtrarAtipicos(numeros: number[], limite: number): number[] {
    if (limite < 0 || !Number.isFinite(limite)) {
        throw new Error ("El límite debe ser un número finito y no negativo.");
    }

    if (numeros.length === 0) {
        return  [];
    }

    const media = calcularMedia(numeros);

    if (media === null) {  //type narrowing: la media pude ser number o null, comprobamos que la media es de tipo number antes de hacer la operación.
        return [];
    }

    return numeros.filter(numero => Math.abs(numero - media) <= limite);
}