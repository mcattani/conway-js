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

    // Establecemos dimensaiones del canvas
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
 * Dibuja la matriz de células en el Canvas.
 *
 * Calcula las dimensiones de cada célula en función del tamaño
 * del Canvas y de las dimensiones de la matriz. Recorre todas
 * las posiciones y dibuja únicamente las células vivas.
 *
 * @param {CanvasRenderingContext2D} contexto - Contexto 2D del Canvas.
 * @param {number[][]} matriz - Matriz que representa el estado de las células.
 * @returns {void}
 */
export function dibujarMatriz(contexto, matriz) {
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

    // Color de célula viva
    contexto.fillStyle = CONFIG.colores.celulaViva;

    // Iteramos sobre cada celda de la matriz
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            // Chequeamos si la célula está viva, si lo está la dibujamos
            if (matriz[i][j] === 1) {
                contexto.fillRect(
                    j * anchoCelda,
                    i * altoCelda,
                    anchoCelda - separacionCelulas,
                    altoCelda - separacionCelulas);
            }
        }
    }
}