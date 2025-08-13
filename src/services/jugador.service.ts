//Este servicio contiene el arreglo de jugadores y toda la lógica para manipular la lista de jugadores,
// filtrar, buscar y calcular estadísticas.

import { Injectable, signal, computed } from '@angular/core';
import { Jugador } from '../models/jugador.model';

@Injectable({
  providedIn: 'root'
})
export class JugadoresService {
  _jugadores = signal <Jugador[]> ([
    { nombre: 'Lionel', apellido: 'Messi', edad: 36, posicion: 'DEL' },
    { nombre: 'Lautaro', apellido: 'Martinez', edad: 27, posicion: 'DEL' },
    { nombre: 'Paulo', apellido: 'Dybala', edad: 28, posicion: 'DEL' },
    { nombre: 'Ángel', apellido: 'Di María', edad: 34, posicion: 'MED' },
    { nombre: 'Nicolás', apellido: 'Otamendi', edad: 37, posicion: 'DEF' },
    { nombre: 'Marcos', apellido: 'Acuña', edad: 30, posicion: "DEF" },
    { nombre: 'Leandro', apellido: 'Paredes', edad: 27, posicion: 'MED' },
    { nombre: 'Giovani', apellido: 'Lo Celso', edad: 26, posicion: 'MED' },
    { nombre: 'Emiliano', apellido: 'Martínez', edad: 29, posicion: 'ARQ' },
    { nombre: 'Franco', apellido: 'Armani', edad: 35, posicion: 'ARQ' },
    { nombre: 'Nicolás', apellido: 'Tagliafico', edad: 29, posicion: 'DEF' },
    { nombre: 'Guido', apellido: 'Rodríguez', edad: 27, posicion: 'MED' },
    { nombre: 'Gonzalo', apellido: 'Montiel', edad: 25, posicion: 'DEF' },
    { nombre: 'Rodrigo', apellido: 'De Paul', edad: 27, posicion: 'MED' },
    { nombre: 'Valentin', apellido: 'Barco', edad: 19, posicion: 'DEF' },
  ]);

  public readonly jugadores = this._jugadores.asReadonly();

  public filtrarPorPosicion(jugadores: Jugador[], posicion: string): Jugador[] {
    if (posicion === 'Todos') {
      return jugadores;
    }
    return jugadores.filter(j => j.posicion === posicion);
  }

  private buscar(jugador: Jugador, termino: string): boolean {
    return jugador.nombre.toLowerCase().includes(termino) || jugador.apellido.toLowerCase().includes(termino);
  }

  public buscarPorNombre(jugadores: Jugador[], busqueda: string): Jugador[] {
    const busquedaLower = busqueda.toLowerCase().trim();
    if (busquedaLower === '') {
      return jugadores;
    }
    return jugadores.filter(j => this.buscar(j, busquedaLower));
  }

  public readonly edadPromedio = computed(() => {
    return this.calcularPromedioEdades(this.jugadores());
  });

  private getJugadoresCount(): number {
    return this.jugadores().length;
  }

  private calcularPromedioEdades(jugadores: Jugador[]): number {
    if (this.getJugadoresCount() === 0) {
      return 0;
    }
    const sumaEdades = jugadores.reduce((sum, jugador) => sum + jugador.edad, 0);
    return sumaEdades / jugadores.length;
  }

  private encontrarJugadorMasViejo(jugadores: Jugador[]): Jugador | undefined {
     if (this.getJugadoresCount() === 0) {
      return undefined;
    }
    return jugadores.reduce((jugadorMasViejoActual, jugador) => {
      return (jugador.edad > jugadorMasViejoActual.edad) ? jugador : jugadorMasViejoActual;
    }, jugadores[0]);
  }

  eliminarJugadorMasViejo(): void {
    if (this.getJugadoresCount() === 0) {
      return;
    }
    const jugadoresActuales = this._jugadores();
    const jugadorMasViejo = this.encontrarJugadorMasViejo(jugadoresActuales);

    if (jugadorMasViejo) {
      const nuevosJugadores = jugadoresActuales.filter(j => j !== jugadorMasViejo);
      this._jugadores.set(nuevosJugadores);
    }
  }
}

