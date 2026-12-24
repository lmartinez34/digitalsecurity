# Videoclub Nocturno

Catálogo de películas con Node.js, Express, MongoDB y JavaScript sin frameworks.
Nació como proyecto de Seguridad en Entornos de Desarrollo (UCA). Esta es la
versión corregida: las vulnerabilidades de práctica que describe `PLAYBOOK.pdf`
ya no están presentes.

## Ejecutarlo

1. Copia `.env.example` como `.env` y reemplaza todos los secretos
   (`openssl rand -hex 24` genera uno).
2. Levanta los servicios: `docker compose up -d --build`
3. Abre http://localhost:8080

Las claves de MongoDB se fijan en el primer arranque. Si las cambias después,
hay que recrear la base con `docker compose down -v`, que **borra los datos**.

## Seguridad

- MongoDB exige usuario y contraseña y no publica ningún puerto.
- La API solo es accesible a través de nginx, que añade una CSP estricta.
- El texto de las películas se muestra como texto, nunca como HTML.
- Las imágenes se validan por su contenido real.
- Hay límite de solicitudes por visitante y control de permisos por rol.
- Cambiar la contraseña cierra las demás sesiones.
