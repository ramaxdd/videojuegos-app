import { Injectable } from '@angular/core';
import { Videojuego } from '../interfaces/videojuego.interface';

@Injectable({
  providedIn: 'root'
})
export class VideojuegoService {

  private videojuegos: Videojuego[] = [
    {
      id: 1,
      titulo: 'The Legend of Zelda: Breath of the Wild',
      genero: 'Aventura / Acción',
      desarrollador: 'Nintendo',
      anioLanzamiento: 2017,
      plataforma: 'Nintendo Switch',
      calificacion: 10,
      disponible: true,
      precioUSD: 59.99
    },
    {
      id: 2,
      titulo: 'Red Dead Redemption 2',
      genero: 'Aventura / Mundo Abierto',
      desarrollador: 'Rockstar Games',
      anioLanzamiento: 2018,
      plataforma: 'PS4 / Xbox One / PC',
      calificacion: 10,
      disponible: true,
      precioUSD: 39.99
    },
    {
      id: 3,
      titulo: 'Cyberpunk 2077',
      genero: 'RPG / Acción',
      desarrollador: 'CD Projekt Red',
      anioLanzamiento: 2020,
      plataforma: 'PC / PS5 / Xbox Series X',
      calificacion: 8,
      disponible: true,
      precioUSD: 49.99
    },
    {
      id: 4,
      titulo: 'God of War Ragnarök',
      genero: 'Acción / Aventura',
      desarrollador: 'Santa Monica Studio',
      anioLanzamiento: 2022,
      plataforma: 'PS4 / PS5',
      calificacion: 10,
      disponible: true,
      precioUSD: 69.99
    },
    {
      id: 5,
      titulo: 'Elden Ring',
      genero: 'RPG / Souls-like',
      desarrollador: 'FromSoftware',
      anioLanzamiento: 2022,
      plataforma: 'PC / PS5 / Xbox Series X',
      calificacion: 10,
      disponible: true,
      precioUSD: 59.99
    },
    {
      id: 6,
      titulo: 'Hollow Knight',
      genero: 'Metroidvania / Plataformas',
      desarrollador: 'Team Cherry',
      anioLanzamiento: 2017,
      plataforma: 'PC / Switch / PS4',
      calificacion: 9,
      disponible: true,
      precioUSD: 14.99
    },
    {
      id: 7,
      titulo: 'Final Fantasy XVI',
      genero: 'RPG / Acción',
      desarrollador: 'Square Enix',
      anioLanzamiento: 2023,
      plataforma: 'PS5 / PC',
      calificacion: 8,
      disponible: false,
      precioUSD: 69.99
    },
    {
      id: 8,
      titulo: 'Minecraft',
      genero: 'Sandbox / Survival',
      desarrollador: 'Mojang Studios',
      anioLanzamiento: 2011,
      plataforma: 'Multiplataforma',
      calificacion: 9,
      disponible: true,
      precioUSD: 26.95
    },
    {
      id: 9,
      titulo: 'Hades',
      genero: 'Roguelite / Acción',
      desarrollador: 'Supergiant Games',
      anioLanzamiento: 2020,
      plataforma: 'PC / Switch / PS4',
      calificacion: 9,
      disponible: true,
      precioUSD: 24.99
    },
    {
      id: 10,
      titulo: 'Starfield',
      genero: 'RPG / Exploración espacial',
      desarrollador: 'Bethesda Game Studios',
      anioLanzamiento: 2023,
      plataforma: 'PC / Xbox Series X',
      calificacion: 7,
      disponible: false,
      precioUSD: 69.99
    }
  ];

  getVideojuegos(): Videojuego[] {
    return this.videojuegos;
  }

  getVideojuegoById(id: number): Videojuego | undefined {
    return this.videojuegos.find(v => v.id === id);
  }
}
