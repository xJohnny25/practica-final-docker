# Entrega Docker Compose: BBDD + Laravel + Frontend

Este proyecto levanta 3 servicios con Docker Compose:

- **db**: MySQL 8.0
- **backend**: imagen propia de Laravel sobre `php:8.2-apache`
- **frontend**: imagen propia con Nginx sirviendo una web estática que consume el backend

## Estructura

```text
laravel_compose_demo/
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── .env.example.docker
│   ├── docker/
│   │   ├── apache/000-default.conf
│   │   └── entrypoint.sh
│   └── (aquí va tu proyecto Laravel)
└── frontend/
    ├── Dockerfile
    ├── index.html
    ├── styles.css
    └── js/app.js
```

## Qué hace cada servicio

### 1) Base de datos (`db`)
- Usa la imagen oficial `mysql:8.0`.
- Crea automáticamente una base de datos llamada `laravel_app`.
- Crea el usuario `laravel_user` con contraseña `laravel_pass`.
- Guarda los datos en el volumen `db_data`, así no se pierden al reiniciar contenedores.

### 2) Backend (`backend`)
- Construye una imagen desde la carpeta `backend/`.
- Parte de `php:8.2-apache`.
- Instala extensiones necesarias para Laravel y MySQL.
- Copia tu proyecto Laravel dentro de la imagen.
- Expone Apache en `http://localhost:8080`.
- En el arranque:
  - ejecuta `composer install`
  - crea `.env` si no existe
  - genera la `APP_KEY`
  - espera a que MySQL esté disponible
  - lanza migraciones con `php artisan migrate --force`

### 3) Frontend (`frontend`)
- Construye una imagen desde la carpeta `frontend/`.
- Usa `nginx:alpine`.
- Sirve una web sencilla en `http://localhost:8081`.
- Esa web hace una petición al backend Laravel.

## Puesta en marcha

## 0. Antes de levantar
Copia **tu proyecto Laravel real** dentro de `backend/`.

Ese directorio debe contener al menos:
- `artisan`
- `composer.json`
- `app/`
- `routes/`
- `public/`

## 1. Configura Laravel
Puedes partir del archivo `.env.example.docker` y crear tu `.env` con esos valores.

Valores de BBDD:

```env
DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=laravel_app
DB_USERNAME=laravel_user
DB_PASSWORD=laravel_pass
```

## 2. Levantar los servicios
Desde la carpeta raíz:

```bash
docker compose up --build -d
```

## 3. Comprobar que todo está levantado

```bash
docker compose ps
```

## 4. Accesos
- Backend Laravel: `http://localhost:8080`
- Frontend: `http://localhost:8081`
- MySQL desde el host: puerto `3307`

## 5. Comandos útiles

### Ver logs
```bash
docker compose logs -f
```

### Ver logs solo del backend
```bash
docker compose logs -f backend
```

### Ejecutar comandos artisan
```bash
docker compose exec backend php artisan migrate
```

```bash
docker compose exec backend php artisan db:seed
```

### Entrar al contenedor del backend
```bash
docker compose exec backend bash
```

### Parar los servicios
```bash
docker compose down
```

### Parar y borrar también volumen de base de datos
```bash
docker compose down -v
```

## Ruta que debe exponer Laravel
El frontend de ejemplo llama a:

```text
GET http://localhost:8080/api/users
```

Si tu aplicación tiene otra ruta, cambia esta línea en `frontend/js/app.js`:

```js
const API_URL = 'http://localhost:8080/api/users';
```

## Ejemplo mínimo de ruta en Laravel
Si necesitas una ruta rápida para la demo, puedes dejar algo así en `routes/api.php`:

```php
use Illuminate\Support\Facades\Route;
use App\Models\User;

Route::get('/users', function () {
    return User::select('id', 'name', 'email')->get();
});
```

## Cómo funciona el flujo completo
1. Docker Compose crea la red interna del proyecto.
2. `db` arranca y crea la base de datos.
3. `backend` se conecta a `db` usando el nombre del servicio como host: `DB_HOST=db`.
4. Apache sirve Laravel en el puerto 8080.
5. `frontend` sirve la web en el puerto 8081.
6. El navegador abre el frontend y este hace peticiones HTTP al backend.
7. Laravel consulta MySQL y devuelve JSON al frontend.

## Qué entregar al profesor
- Carpeta completa con:
  - `docker-compose.yml`
  - `backend/` con tu proyecto Laravel y su Dockerfile
  - `frontend/` con su Dockerfile y archivos
  - `README.md` con la guía de arranque
- Opcionalmente, capturas o vídeo mostrando:
  - `docker compose up`
  - frontend funcionando
  - backend respondiendo
  - datos saliendo de MySQL

## Observación importante
El frontend de ejemplo es deliberadamente simple para que la práctica se centre en Docker Compose, imágenes y comunicación entre servicios.
