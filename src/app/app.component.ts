import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para directivas comunes como NgIf, NgFor
import { JugadorComponent } from './jugadores/jugadores.component'; // Asegúrate de que esta ruta sea la correcta

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    JugadorComponent
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'scaloneta';
}
