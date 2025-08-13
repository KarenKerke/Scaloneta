import { SelectModule } from 'primeng/select';
import { Component, computed, signal, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { JugadoresService } from '../../services/jugador.service';


@Component({
  selector: 'app-jugadores',
  templateUrl: './jugadores.component.html',
  imports: [ CommonModule, FormsModule, TableModule, SelectModule, InputTextModule, ButtonModule ],
})
export class JugadorComponent {

  constructor(@Inject(JugadoresService) private readonly jugadoresService: JugadoresService) {}

  posiciones = ['Todos', 'DEL', 'MED', 'DEF', 'ARQ'];
  posicionSeleccionada = signal('Todos');

  terminoBusqueda = signal('');

  jugadoresFiltrados = computed(() => {
    let todos = this.jugadoresService.jugadores();
    let filtradosPorPosicion = this.jugadoresService.filtrarPorPosicion(todos, this.posicionSeleccionada());
    return this.jugadoresService.buscarPorNombre(filtradosPorPosicion, this.terminoBusqueda());
  });

  get edadPromedio() {
    return this.jugadoresService.edadPromedio;
  }

  onEliminarJugadorMasViejo() {
    this.jugadoresService.eliminarJugadorMasViejo();
  }

}
