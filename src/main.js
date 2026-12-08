import './style.css'
import { generarMatriz, contarVecinosVivos, evolucionarMatriz } from './logica.js'
import { inicializarCanvas, dibujarFondo, dibujarMatriz } from './interfaz.js'

const matriz = generarMatriz(75,150);
const contexto = inicializarCanvas()
dibujarFondo(contexto)
dibujarMatriz(contexto, matriz)
