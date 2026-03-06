Pega aquí tu proyecto Laravel ya existente.

Importante:
1. Este directorio debe contener composer.json y artisan.
2. Tu aplicación debe exponer sus archivos públicos en /public.
3. Si ya tienes un .env propio, adapta la conexión a la base de datos con estos valores:
   DB_CONNECTION=mysql
   DB_HOST=db
   DB_PORT=3306
   DB_DATABASE=laravel_app
   DB_USERNAME=laravel_user
   DB_PASSWORD=laravel_pass
4. Si tu app usa seeders, puedes ejecutar luego:
   docker compose exec backend php artisan db:seed
5. Si la ruta que consume el frontend no es /api/users, cambia frontend/js/app.js
