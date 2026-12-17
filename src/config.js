/** @file Contiene valores de configuración **/

export const CONFIG = {
    canvas: {
        ancho: 1200,
        alto: 600
    },
    tablero: {
        filas: 75,
        columnas: 150,
        opciones: {
            pequeno: {
                filas: 30,
                columnas: 60
            },
            mediano: {
                filas: 50,
                columnas: 100
            },
            estandar: {
                filas: 75,
                columnas: 150
            },
            denso: {
                filas: 100,
                columnas: 200
            },
            altaDensidad: {
                filas: 150,
                columnas: 300
            }
        }
    },
    colores: {
        fondo: "#080d19",
        celulaViva: "#38bdf8",
        celulaNueva: "#facc15"
    },
    velocidad: {
        evolucion: 150
    },
    dibujo: {
        separacion: 1
    }
};