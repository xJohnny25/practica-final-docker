#!/bin/sh
set -e

cd /var/www/html

if [ -f composer.json ]; then
  composer install --no-interaction --prefer-dist
fi

if [ ! -f .env ] && [ -f .env.example ]; then
  cp .env.example .env
fi

php artisan key:generate --force || true
php artisan config:clear || true
php artisan cache:clear || true

# Ejecutar migraciones automáticamente (no falla si ya están aplicadas)
php artisan migrate --seed --force || true

exec "$@"
