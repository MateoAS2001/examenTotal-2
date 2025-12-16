# Frontend Angular para Support Ticket

Aplicación Angular minimal para consumir la API del microservicio `support-ticket`.

Características
- Listado de tickets con búsqueda y filtros básicos
- Crear / editar / eliminar tickets (CRUD)
- Estilo sencillo y distintivo (colores y diseño minimal)

Requisitos
- Node.js (16+) y npm
- Angular CLI (opcional, puede instalarse con `npm i -g @angular/cli`)

Instalación y ejecución
```bash
cd frontend
npm install
npm start
```

La app asume que la API está en `http://localhost:8080/api/v1/support-tickets`.
Si tu backend está en otra URL, modifica `src/environments/environment.ts`.

Nota: habilita CORS en el backend si accedes desde `ng serve` (`localhost:4200`).
