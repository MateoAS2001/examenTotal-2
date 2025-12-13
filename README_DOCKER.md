# support-ticket -

 Docker y uso en Postman Este README contiene instrucciones completas para: crear la base de datos MySQL Prueba, poblarla con los inserts de ejemplo, construir y ejecutar la imagen Docker del microservicio, y ejemplos listos para ejecutar en Postman. Requisitos del entorno - Docker Desktop en Windows (si vas a usar Docker) - MySQL (Wampserver) corriendo localmente si quieres usar la BD Prueba - Maven y Java para compilar localmente (opcional) 1) Crear la base de datos MySQL (opcional) Si usas MySQL en Wampserver y quieres crear la base Prueba manualmente, abre una consola MySQL o usa phpMyAdmin y ejecuta:
sql
CREATE DATABASE IF NOT EXISTS Prueba CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
Si tu usuario es root y no tiene contraseña (Wamp por defecto), la aplicación puede crear la BD automáticamente cuando se arranque desde Docker gracias a createDatabaseIfNotExist=true. Si prefieres crearla manualmente, usa el comando anterior. 2) Poblar con datos de ejemplo El proyecto ya incluye src/main/resources/data.sql con 10 inserts de ejemplo. Si la aplicación se inicia con spring.sql.init.mode=always, estos inserts se ejecutarán automáticamente (tanto en H2 como en MySQL si está habilitado). Si quieres ejecutar los inserts manualmente en MySQL usa (desde PowerShell o cmd):
powershell
mysql -u root -p -e "USE Prueba; SOURCE C:/ruta/al/proyecto/support-ticket/src/main/resources/data.sql;"
Si tu root no tiene contraseña omite -p. Construcción de imagen Docker Desde la raíz del proyecto (support-ticket):
bash
docker build -t support-ticket:latest .
Comando para ejecutar contenedor Ejemplo de docker run usando host.docker.internal para conectarse al MySQL del host (Windows):
bash
docker run -d \
  -e SPRING_DATASOURCE_URL="jdbc:mysql://host.docker.internal:3306/Prueba?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC" \
  -e SPRING_DATASOURCE_USERNAME=root \
  -e SPRING_DATASOURCE_PASSWORD="" \
  -p 8080:8080 \
  --name support-ticket \
  support-ticket:latest
Notas: - Si tu MySQL usa contraseña, ponla en SPRING_DATASOURCE_PASSWORD. - Si prefieres usar H2 para pruebas rápidas, no pases SPRING_DATASOURCE_URL y la app usará H2 por defecto (ver application.properties). URL base y ejemplos de consumo Base URL: http://localhost:8080 - Crear ticket (POST) - URL: POST http://localhost:8080/api/v1/support-tickets - Headers: Content-Type: application/json - Body (raw JSON):
json
{
  "ticketNumber": "ST-2025-000146",
  "requesterName": "Juan Perez",
  "category": "SOFTWARE",
  "estimatedCost": 120.50,
  "currency": "USD",
  "dueDate": "2026-01-31"
}
- Listar / filtrar tickets (GET) - URL: GET http://localhost:8080/api/v1/support-tickets - Query params (opcionales): q, status, currency, minCost, maxCost, from, to, page, size, sort. Ejemplos (pegar exactamente en Postman URL o usar la pestaña Params):
http://localhost:8080/api/v1/support-tickets?q=chicaiza
http://localhost:8080/api/v1/support-tickets?status=OPEN
http://localhost:8080/api/v1/support-tickets?currency=USD&minCost=50&maxCost=500
http://localhost:8080/api/v1/support-tickets?from=2025-01-01T00:00:00&to=2025-06-30T23:59:59
http://localhost:8080/api/v1/support-tickets?page=0&size=20&sort=createdAt,desc
Importante: si copias y pegas URLs en Postman asegúrate de no incluir saltos de línea ni espacios finales. El error que ves (%0A) indica que hay un carácter de nueva línea al final de la URL; elimina ese carácter o usa la pestaña Params para evitar problemas de encoding.