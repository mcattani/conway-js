[![JavaScript](https://img.shields.io/badge/JavaScript-Web-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![npm](https://img.shields.io/badge/npm-gesti%C3%B3n%20de%20dependencias-CB3837?logo=npm&logoColor=white)](#instalaci%C3%B3n)
[![Licencia: GPL v3](https://img.shields.io/badge/Licencia-GPLv3-blue.svg)](LICENSE)

# Juego de la Vida de Conway en JavaScript

Implementación web del autómata celular creado por John Horton Conway en 1970. Esta cuarta versión lleva la simulación al navegador mediante JavaScript, Canvas y Vite, con controles para iniciar, pausar, reiniciar y ajustar la velocidad de evolución.

El tablero comienza con una matriz aleatoria de 75 filas por 150 columnas por defecto. El tamaño se puede cambiar desde la interfaz mediante un selector con cinco opciones. Cada generación aplica las reglas clásicas del Juego de la Vida y se representa en un Canvas de 1200 × 600 píxeles.

---
## Proyectos relacionados

Esta aplicación es la cuarta versión de la secuencia de implementaciones del Juego de la Vida de Conway:

1. [conway_writeups_cli_py](https://github.com/mcattani/conway_writeups_cli_py): cuadernos didácticos y versión para consola.
2. [conway_pygame](https://github.com/mcattani/conway_pygame): versión gráfica interactiva con Pygame.
3. [conway_arduino](https://github.com/mcattani/conway_arduino): simulación física en Arduino Nano con una matriz LED.
4. **conway-js**: versión web con JavaScript y Canvas.
---

## Características

- Simulación del Juego de la Vida con las reglas clásicas de nacimiento, supervivencia y muerte.
- Renderizado del tablero mediante la API Canvas del navegador.
- Destaque visual de las células recién nacidas en cada generación.
- Tablero aleatorio configurable mediante un selector de tamaño.
- Cinco tamaños disponibles: 30 × 60, 50 × 100, 75 × 150, 100 × 200 y 150 × 300 células.
- Contador de generaciones.
- Controles para iniciar, pausar y reiniciar la simulación.
- Selector de velocidad entre 50 y 500 ms por generación.
- Interfaz responsive con tema oscuro.
- Proyecto organizado en módulos JavaScript y configurado con Vite.

## Requisitos

- Node.js 20.19.x, o Node.js 22.12 o superior.
- npm para instalar las dependencias y ejecutar los comandos del proyecto.

## Estructura del proyecto

```text
.
├── src/
│   ├── config.js       # Dimensiones, colores y separación del dibujo
│   ├── interfaz.js     # Inicialización y renderizado del Canvas
│   ├── logica.js       # Reglas, vecinos y evolución de generaciones
│   ├── main.js         # Eventos, temporizador y controles
│   └── style.css       # Estilos de la interfaz
├── index.html          # Estructura y contenido de la página
├── package.json        # Scripts y dependencias
├── package-lock.json   # Versiones bloqueadas de las dependencias
└── LICENSE             # Licencia GNU GPL v3
```

## Instalación

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/mcattani/conway-js.git
cd conway-js
npm install
```

## Ejecución

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre la dirección que muestra Vite en la terminal, normalmente `http://localhost:5173`.

## Compilación

Genera una versión optimizada para producción:

```bash
npm run build
```

Los archivos de producción se guardan en `dist/`.

Para probar esa compilación localmente:

```bash
npm run preview
```

## Controles

| Control | Acción |
| --- | --- |
| `Iniciar` | Comienza la evolución automática |
| `Pausar` | Detiene la evolución sin borrar el tablero |
| `Reiniciar` | Genera otro tablero aleatorio y vuelve el contador a cero |
| `Tablero` | Cambia el tamaño de la cuadrícula y genera un tablero nuevo |
| `Velocidad` | Ajusta el intervalo entre generaciones |

## Reglas

- Una célula viva con 2 o 3 vecinas vivas sobrevive.
- Una célula viva con menos de 2 vecinas vivas muere por soledad.
- Una célula viva con más de 3 vecinas vivas muere por sobrepoblación.
- Una célula muerta con exactamente 3 vecinas vivas nace.

Las células fuera de los límites del tablero no se cuentan como vecinas.

## Licencia

Este proyecto se distribuye bajo la licencia [GNU General Public License v3.0](LICENSE).

---

Desarrollado por [The Nerdy Apprentice](https://thenerdyapprentice.blogspot.com/).

[![Invítame un café en Cafecito](https://img.shields.io/badge/Cafecito-Soporte-orange?style=flat-square&logo=coffeescript&logoColor=white)](https://cafecito.app/thenerdyapprentice)
