import './style.css'
import { generarMatriz, evolucionarMatriz } from './logica.js'
import { inicializarCanvas, dibujarMatriz } from './interfaz.js'

// Inicializamos la matriz y el Canvas
let matriz = generarMatriz(75, 150);
const contexto = inicializarCanvas();

// Dibujamos la matriz inicial
dibujarMatriz(contexto, matriz);

// Calcula la siguiente generación y actualiza el Canvas
function avanzarGeneracion() {
    matriz = evolucionarMatriz(matriz);
    dibujarMatriz(contexto, matriz);
}

// Ejecutamos la simulación casa X cantidad de tiempo (en milisegundos)
setInterval(avanzarGeneracion, 300);