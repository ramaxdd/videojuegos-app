export interface Videojuego {
  id: number;
  titulo: string;
  genero: string;
  desarrollador: string;
  anioLanzamiento: number;
  plataforma: string;
  calificacion: number; // 1 a 10
  disponible: boolean;
  precioUSD: number;
}
