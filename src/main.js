import './style.css'
import { generarMatriz, evolucionarMatriz } from './logica.js'
import { inicializarCanvas, dibujarMatriz } from './interfaz.js'

// Variables globales
let temporizador = null;
let velocidadEvolucion = 100;
let numeroGeneracion = 0;

// Obtenemos los elementos del DOM
const botonIniciar = document.getElementById("iniciar");
const botonReinciar = document.getElementById("reiniciar");
const contadorEvolucion = document.getElementById("generacion");

// Conectamos a los eventos
botonIniciar.addEventListener("click", iniciarPausar);
botonReinciar.addEventListener("click", reiniciar);

// Inicializamos la matriz y el Canvas
let matriz = generarMatriz(75, 150);
const contexto = inicializarCanvas();

// Dibujamos la matriz inicial
dibujarMatriz(contexto, matriz);

/**
 * Calcula y dibuja la siguiente generación de la simulación.
 *
 * Evoluciona la matriz actual aplicando las reglas de Conway,
 * actualiza el estado de la matriz, dibuja el nuevo resultado
 * en el Canvas e incrementa el contador de generaciones.
 *
 * @returns {void}
 */
function avanzarGeneracion() {
    matriz = evolucionarMatriz(matriz);
    dibujarMatriz(contexto, matriz);
    numeroGeneracion++;
    contadorEvolucion.textContent = numeroGeneracion;

}

/**
 * Inicia o pausa la simulación según su estado actual.
 *
 * Comprueba si existe un temporizador activo. Si la simulación
 * está detenida, inicia la evolución automática mediante setInterval.
 * Si está en ejecución, detiene el temporizador y actualiza el
 * estado del botón.
 *
 * @returns {void}
 */
function iniciarPausar() {
    // Si la simulación está detenida
    if (temporizador === null) {
        temporizador = setInterval(avanzarGeneracion, velocidadEvolucion);
        botonIniciar.textContent = "Pausar";
    } else {
        // Si la simulación está en ejecución
        clearInterval(temporizador);
        temporizador = null;
        botonIniciar.textContent = "Iniciar";
    }
}

/**
 * Reinicia la simulación y restaura el estado inicial del tablero.
 *
 * Genera una nueva matriz, restablece el contador de generaciones
 * y actualiza la representación visual del tablero.
 *
 * @returns {void}
 */
function reiniciar() {
    null;

}
