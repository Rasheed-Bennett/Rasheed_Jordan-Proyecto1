import { useState } from 'react';
import { caballo, mapa } from './AjedresElementos';
import './App.css'

export default function MapaAjedres ({ caballo, mapa }) {
    const cuadroRojo = (fila, columna) => {
        const cuadroColor = mapa.espaciosRetrocedidos;
        for (let i = 0; i < cuadroColor.length; i++) {
            if (cuadroColor[i][0] === fila && cuadroColor[i][1] === columna) {
                return true;
            }
        }
        return false;
    }

    const cuadroVerde = (fila, columna) => {
        const cuadroColor = caballo.posicionesAnteriores;
        for (let i = 0; i < cuadroColor.length; i++) {
            if (cuadroColor[i][0] === fila && cuadroColor[i][1] === columna) {
                return true;
            }
        }
        return false;
    }

    const cuadroNaranja = (fila, columna) => {
        const cuadroColor = mapa.espaciosRestringidos;
        for (let i = 0; i < cuadroColor.length; i++) {
            if (cuadroColor[i][0] === fila && cuadroColor[i][1] === columna) {
                return true;
            }
        }
        return false;
    }

    const posicionCaballo = (fila, columna) => {
        if (caballo.posicionActual[0] === fila && caballo.posicionActual[1] === columna) {
            return true;
        }        
        return false;
    }

    const crearTablero = (fila, columna) => {
        const color = ((fila + columna) % 2) ? 'white' : 'black';
        let nombreClase = "cuadro ";
        nombreClase += color

        if (cuadroRojo(fila, columna)) {
            nombreClase += " rojo";
        }
        else if (cuadroVerde(fila, columna)) {
            nombreClase += " verde";
        }
        else if (cuadroNaranja(fila, columna)) {
            nombreClase += " naranja";
        }
        return (
            <div 
                className={nombreClase} 
                key={`${fila}-${columna}`}
            >
                {posicionCaballo(fila, columna) && 
                (<img 
                    src="assets/caballoIMG.png"
                    alt="Caballo" 
                    className='caballero'>
                </img>)}
            </div>
        );
    }

    return (
        <div className='tablero'>
            {Array.from({ length: mapa.filas }, (_, fila) => (
                <div className='fila' key={fila}>
                    {Array.from({ length: mapa.columnas }, (_, columna) => (
                        crearTablero(fila, columna)
                    ))}
                </div>
            ))}
        </div>
    );
};