import './style.css'
import { generarMatriz, evolucionarMatriz } from './logica.js'
import { inicializarCanvas, dibujarMatriz, detectarNacimientos } from './interfaz.js'
import { version } from '../package.json'
import { CONFIG } from './config.js'

// Variables globales
let temporizador = null;
let velocidadEvolucion = CONFIG.velocidad.evolucion;
let numeroGeneracion = 0;

// Tamaño del tablero
let cantFilas = CONFIG.tablero.filas;
let cantColumnas = CONFIG.tablero.columnas;

// Obtenemos los elementos del DOM
const botonIniciar = document.getElementById("iniciar");
const botonReiniciar = document.getElementById("reiniciar");
const contadorEvolucion = document.getElementById("generacion");
const sliderVelocidad = document.getElementById("velocidad");
const textoVelocidad = document.getElementById("velocidad-valor");
const textoVersion = document.getElementById("version-proyecto");
const selectorDimensiones = document.getElementById("dimensiones");

// Setea la versión en el footer a partir del archivo package.json
textoVersion.textContent = `v${version}`;

// Conectamos a los eventos
botonIniciar.addEventListener("click", iniciarPausar);
botonReiniciar.addEventListener("click", reiniciar);
sliderVelocidad.addEventListener("input", cambiarVelocidad);
selectorDimensiones.addEventListener("change", cambioDimension);

// Inicializamos la matriz y el Canvas
let matriz = generarMatriz(cantFilas, cantColumnas);
const contexto = inicializarCanvas();

// Dibujamos la matriz inicial
dibujarMatriz(contexto, matriz, []);

/**
 * Calcula y dibuja la siguiente generación de la simulación.
 *
 * Evoluciona la matriz actual aplicando las reglas de Conway,
 * detecta las células recién nacidas, actualiza el estado de la matriz,
 * dibuja el nuevo resultado en el Canvas e incrementa el contador.
 *
 * @returns {void}
 */
function avanzarGeneracion() {
    // Guardamaos matriz anterior
    const matrizAnterior = matriz;
    // Calculamos nueva generación
    matriz = evolucionarMatriz(matriz);
    // Detectamos células recién nacidas
    const matrizNacimientos = detectarNacimientos(matrizAnterior, matriz);
    // Dibujamos la nueva generación destacando los nacimientos
    dibujarMatriz(contexto, matriz, matrizNacimientos);
    // Actualizamos contador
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
 * Detiene la simulación si está activa, genera una nueva matriz,
 * restablece el contador de generaciones y actualiza la representación
 * visual del tablero y el estado del botón.
 *
 * @returns {void}
 */
function reiniciar() {
    clearInterval(temporizador);
    temporizador = null;
    numeroGeneracion = 0;
    contadorEvolucion.textContent = numeroGeneracion;
    matriz = generarMatriz(cantFilas, cantColumnas);
    dibujarMatriz(contexto, matriz,[]);
    botonIniciar.textContent = "Iniciar";
}

/**
 * Actualiza la velocidad de evolución de la simulación.
 *
 * Obtiene el nuevo intervalo desde el slider, actualiza la variable
 * de velocidad y el texto informativo. Si la simulación está activa,
 * reinicia el temporizador para aplicar inmediatamente la nueva velocidad.
 *
 * @returns {void}
 */
function cambiarVelocidad() {
    // Obtenemos el valor del slider y lo convertimos a número
    velocidadEvolucion = Number(sliderVelocidad.value);

    // Actualizamos el texto de velocidad
    textoVelocidad.textContent = `${velocidadEvolucion} ms`;

    // Si la simulación está en ejecución, actualizamos el temporizador
    if (temporizador !== null) {
        clearInterval(temporizador);
        temporizador = setInterval(avanzarGeneracion, velocidadEvolucion);
    }
}

/**
 * Actualiza las dimensiones del tablero según la opción seleccionada.
 *
 * Obtiene la configuración correspondiente al tamaño elegido,
 * actualiza la cantidad de filas y columnas y reinicia la simulación
 * para aplicar las nuevas dimensiones.
 *
 * @returns {void}
 */
function cambioDimension() {
    // Obtenemos la opción seleccionada
    const opcionSeleccionada = selectorDimensiones.value;

    // Actualizamos las dimensiones del tablero según la opción seleccionada
    const dimensiones = CONFIG.tablero.opciones[opcionSeleccionada];
    cantFilas = dimensiones.filas;
    cantColumnas = dimensiones.columnas;

    // Llamamos a la función reiniciar para aplicar los cambios 
    reiniciar();
}