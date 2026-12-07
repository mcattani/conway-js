/** @file Lógica principal del Juego de la Vida de Conway */

// Definimos las direcciones de los vecinos (8 direcciones)
const DIRECCIONES = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1], [0, 1],
    [1, -1], [1, 0], [1, 1]
];

/**
 * Genera una matriz con valores aleatorios de 0 o 1.
 *
 * @param {number} filas - Cantidad de filas.
 * @param {number} columnas - Cantidad de columnas.
 * @returns {number[][]} Matriz generada.
 */
export function generarMatriz(filas, columnas) {
    const matriz = []

    // Poblamos la matriz con valores aleatorios
    for (let i = 0; i < filas; i++) {
        const fila = []
        for (let j = 0; j < columnas; j++) {
            const v_random = Math.floor(Math.random() * 2); // Val. Aleatorio: 0 o 1
            fila.push(v_random);
        }
        matriz.push(fila);
    }

    return matriz;
}


/**
 * Cuenta la cantidad de vecinos vivos alrededor de una celda específica.
 *
 * @param {number[][]} matriz - La matriz del juego.
 * @param {number} fila - La fila de la celda.
 * @param {number} columna - La columna de la celda.
 * @returns {number} La cantidad de vecinos vivos.
 */
export function contarVecinosVivos(matriz, fila, columna) {
    let vecinosVivos = 0;

    // Obtenemos las dimensiones de la matriz
    const filas = matriz.length;
    const columnas = matriz[0].length;

    // Iteramos sobre las direcciones de los vecinos
    for (const [df, dc] of DIRECCIONES) {
        const filaVecina = fila + df;
        const columnaVecina = columna + dc;
        // Verificamos si la posición del vecino está dentro de los límites de la matriz
        if (filaVecina >= 0 && filaVecina < filas && columnaVecina >= 0 && columnaVecina < columnas) {
            // Si el vecino está vivo, incrementamos el contador
            if (matriz[filaVecina][columnaVecina] === 1) {
                vecinosVivos++;
            }
        }
    }
    return vecinosVivos;
}