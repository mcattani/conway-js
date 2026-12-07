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
 * Cuenta la cantidad de vecinos vivos alrededor de una célula específica.
 *
 * @param {number[][]} matriz - La matriz del juego.
 * @param {number} fila - La fila de la célula.
 * @param {number} columna - La columna de la célula.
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

/**
 * Calcula el estado de la próxima generación de una célula.
 *
 * @param {number} estadoActual - El estado actual de la célula (0 o 1).
 * @param {number} vecinosVivos - La cantidad de vecinos vivos.
 * @returns {number} El estado de la próxima generación (0 o 1).
 */
export function estadoProximaGeneracion(estadoActual, vecinosVivos) {
    if (estadoActual === 1) {
        // Una célula viva sobrevive con 2 o 3 vecinos vivos
        if (vecinosVivos === 2 || vecinosVivos === 3) {
            return 1;
        }
    } else {
        // Una célula muerta revive con exactamente 3 vecinos vivos
        if (vecinosVivos === 3) {
            return 1;
        }
    }
    return 0; // La célula muere o permanece muerta
}


/**
 * Evoluciona la matriz a la próxima generación.
 *
 * @param {number[][]} matriz - La matriz actual del juego.
 * @returns {number[][]} La matriz de la próxima generación.
 */
export function evolucionarMatriz(matriz) {
    // Creamos una copia de la matriz para almacenar la próxima generación
    const matrizSiguiente = matriz.map(fila => [...fila]);

    // Iteramos sobre cada célula de la matriz
    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {
            // Estado actual de la célula
            const estadoActual = matriz[i][j];
            // Contamos los vecinos vivos
            const vecinosVivos = contarVecinosVivos(matriz, i, j);
            // Calculamos el estado de la próxima generación
            matrizSiguiente[i][j] = estadoProximaGeneracion(estadoActual, vecinosVivos);
        }
    }

    return matrizSiguiente;
}