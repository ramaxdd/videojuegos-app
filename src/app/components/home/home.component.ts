import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  appNombre: string = 'GameVault';
  appVersion: string = '1.0.0';
  totalJuegos: number = 10;

  caracteristicas = [
    { icono: '🗂️', titulo: 'Catálogo Completo', descripcion: 'Explora todos los videojuegos disponibles en nuestra base de datos.' },
    { icono: '⭐', titulo: 'Calificaciones', descripcion: 'Cada juego cuenta con una calificación para que puedas elegir los mejores.' },
    { icono: '🏷️', titulo: 'Precios Actualizados', descripcion: 'Consultá el precio en dólares de cada título fácilmente.' }
  ];
}
