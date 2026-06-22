import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { VideojuegoService } from '../../services/videojuego.service';
import { Videojuego } from '../../interfaces/videojuego.interface';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, UpperCasePipe],
  templateUrl: './game-list.component.html',
  styleUrls: ['./game-list.component.css']
})
export class GameListComponent implements OnInit {

  videojuegos: Videojuego[] = [];
  filtro: string = 'todos';
  busqueda: string = '';

  constructor(private videojuegoService: VideojuegoService) {}

  ngOnInit(): void {
    this.videojuegos = this.videojuegoService.getVideojuegos();
  }

  get videojuegosFiltrados(): Videojuego[] {
    let lista = this.videojuegos;

    if (this.filtro === 'disponible') {
      lista = lista.filter(v => v.disponible);
    } else if (this.filtro === 'noDisponible') {
      lista = lista.filter(v => !v.disponible);
    }

    if (this.busqueda.trim()) {
      const term = this.busqueda.toLowerCase();
      lista = lista.filter(v =>
        v.titulo.toLowerCase().includes(term) ||
        v.genero.toLowerCase().includes(term) ||
        v.desarrollador.toLowerCase().includes(term)
      );
    }

    return lista;
  }

  setFiltro(f: string): void {
    this.filtro = f;
  }

  onBusqueda(event: Event): void {
    this.busqueda = (event.target as HTMLInputElement).value;
  }

  getEstrellas(cal: number): string {
    const llenas = Math.round(cal / 2);
    return '★'.repeat(llenas) + '☆'.repeat(5 - llenas);
  }
}
