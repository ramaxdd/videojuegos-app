# 🎮 GameVault – Catálogo de Videojuegos

Aplicación Angular para gestionar y visualizar un catálogo de videojuegos.

## Requisitos Técnicos Implementados

| Requisito | Implementación |
|-----------|----------------|
| **Interface** | `src/app/interfaces/videojuego.interface.ts` – 9 atributos |
| **Servicio** | `src/app/services/videojuego.service.ts` – 10 juegos precargados |
| **Ruteo** | `src/app/app.routes.ts` – rutas `/` y `/listado` |
| **Componentes** | `HomeComponent`, `GameListComponent`, `NavbarComponent` |
| **Interpolación** | En ambas páginas con datos del componente y servicio |
| **@for** | Recorre lista de videojuegos y de características en Home |
| **@if** | Muestra badge "Obra maestra" si calificación = 10, disponibilidad, precio |
| **Pipes** | `currency` (precio en USD), `uppercase` (desarrollador) |
| **CSS** | Tema oscuro estilo gaming con paleta violeta, `Orbitron` + `Inter` |

## Estructura del Proyecto

```
src/
├── app/
│   ├── interfaces/
│   │   └── videojuego.interface.ts     ← Interface Videojuego
│   ├── services/
│   │   └── videojuego.service.ts       ← Servicio con datos precargados
│   ├── components/
│   │   ├── home/                       ← Página Principal
│   │   └── game-list/                  ← Página Listado
│   ├── shared/
│   │   └── navbar/                     ← Menú de navegación
│   ├── app.routes.ts                   ← Configuración de ruteo
│   ├── app.config.ts
│   └── app.component.ts
├── styles.css                          ← Estilos globales
└── index.html
```

## Interface `Videojuego`

```typescript
export interface Videojuego {
  id: number;
  titulo: string;
  genero: string;
  desarrollador: string;
  anioLanzamiento: number;
  plataforma: string;
  calificacion: number;   // 1 a 10
  disponible: boolean;
  precioUSD: number;
}
```

## Cómo correr el proyecto

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
ng serve

# Abrir en el navegador
# http://localhost:4200
```

## Páginas

- **`/`** – Página principal con bienvenida, descripción y cards de características
- **`/listado`** – Tabla completa de videojuegos con filtros y buscador
