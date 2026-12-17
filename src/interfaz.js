/** @file Lógica principal que maneja la interfaz gráfica */

import { CONFIG } from "./config.js"

/**
 * Inicializa el elemento Canvas y obtiene su contexto de dibujo 2D.
 *
 * Busca el elemento Canvas en el DOM, configura sus dimensiones
 * internas según los valores definidos en CONFIG y obtiene el
 * contexto 2D necesario para realizar las operaciones gráficas.
 *
 * @returns {CanvasRenderingContext2D} Contexto 2D del Canvas.
 * @throws {Error} Si no se encuentra el elemento Canvas.
 * @throws {Error} Si no se puede obtener el contexto 2D.
 */
export function inicializarCanvas() {
    // Obtenemos el elemento canvas del DOM
    const canvas = document.getElementById("tablero");

    // Verificamos si el canvas existe
    if (canvas === null) {
        throw new Error("No se encontró el elemento canvas");
    }

    // Establecemos dimensiones del canvas
    canvas.width = CONFIG.canvas.ancho;
    canvas.height = CONFIG.canvas.alto;

    // Obtenemos el contexto para utilizar las propiedades y funciones necesarias
    const contexto = canvas.getContext("2d");

    if (contexto === null) {
        throw new Error("El navegador no soporta la API de Canvas");
    }

    return contexto;
}

/**
 * Dibuja el fondo del canvas con el color especificado en la configuración.
 *
 * @param {CanvasRenderingContext2D} contexto - Contexto 2D del canvas donde se dibujará el fondo.
 * @returns {void} 
*/
export function dibujarFondo(contexto) {
    // Establecemos el color de fondo y dibujamos un rectángulo que cubra todo el canvas
    contexto.fillStyle = CONFIG.colores.fondo;
    contexto.fillRect(0, 0, CONFIG.canvas.ancho, CONFIG.canvas.alto);
}

/**
 * Detecta las células que nacieron al comparar dos generaciones.
 *
 * @param {number[][]} matrizAnterior - Matriz correspondiente a la generación anterior.
 * @param {number[][]} matrizNueva - Matriz correspondiente a la nueva generación.
 * @returns {{fila: number, columna: number}[]} Array con las coordenadas de las células recién nacidas.
 */
export function detectarNacimientos(matrizAnterior, matrizNueva) {
    const matrizNacimientos = [];

    // Iteramos sobre cada célula de la matriz anterior
    for (let i = 0; i < matrizAnterior.length; i++) {
        for (let j = 0; j < matrizAnterior[i].length; j++) {
            // Comparamos el estado anterior y el actual
            const estadoAnterior = matrizAnterior[i][j];
            const estadoActual = matrizNueva[i][j];

            // Si estaba muerta y ahora está viva, registramos su posición
            if (estadoAnterior === 0 && estadoActual === 1) {
                matrizNacimientos.push({ fila: i, columna: j });
            }
        }
    }

    return matrizNacimientos;
}

/**
 * Dibuja la matriz de células en el Canvas.
 *
 * Calcula las dimensiones de cada célula en función del tamaño
 * del Canvas y de las dimensiones de la matriz. Recorre todas
 * las posiciones y dibuja únicamente las células vivas.
 * Distingue las células recién nacidas mediante un color diferente.
 *
 * @param {CanvasRenderingContext2D} contexto - Contexto 2D del Canvas.
 * @param {number[][]} matriz - Matriz que representa el estado de las células.
 * @param {{fila: number, columna: number}[]} matrizNacimientos - Coordenadas de las células recién nacidas.
 * @returns {void}
 */
export function dibujarMatriz(contexto, matriz, matrizNacimientos) {
    // Separación entre células (en píxeles)
    const separacionCelulas = CONFIG.dibujo.separacion;

    // Limpiamos el canvas antes de dibujar la nueva generación
    dibujarFondo(contexto);

    // Configuramos el tamaño de cada celda basado en las dimensiones del canvas y la matriz
    const anchoCelda = CONFIG.canvas.ancho / matriz[0].length;
    const altoCelda = CONFIG.canvas.alto / matriz.length;

    // Obtenemos dimensiones de matriz
    const filas = matriz.length;
    const columnas = matriz[0].length;

    // Iteramos sobre cada celda de la matriz
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {

            // Inicializamos la variable para identificar si es un nacimiento
            let esNacimiento = false;

            // Comprobamos si la célula es un nacimiento
            for (const nacimiento of matrizNacimientos) {
                if (nacimiento.fila === i && nacimiento.columna === j) {
                    esNacimiento = true;
                    break;
                }
            }

            // Chequeamos si la célula está viva, si lo está la dibujamos
            if (matriz[i][j] === 1) {

                // Seleccionamos el color según si la célula es nueva o superviviente
                if (esNacimiento) {
                    contexto.fillStyle = CONFIG.colores.celulaNueva;
                } else {
                    contexto.fillStyle = CONFIG.colores.celulaViva;
                }

                // Dibujamos la célula en el Canvas
                contexto.fillRect(
                    j * anchoCelda,
                    i * altoCelda,
                    anchoCelda - separacionCelulas,
                    altoCelda - separacionCelulas);
            }
        }
    }
}