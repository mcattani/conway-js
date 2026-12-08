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