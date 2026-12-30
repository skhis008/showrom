#!/bin/sh
set -e

cd /var/www/html

mkdir -p \
  bootstrap/cache \
  storage/framework/cache \
  storage/framework/sessions \
  storage/framework/views \
  storage/logs

DB_FILE="${DB_DATABASE:-/var/www/html/database/database.sqlite}"
mkdir -p "$(dirname "$DB_FILE")"

FRESH=0
if [ ! -f "$DB_FILE" ]; then
  touch "$DB_FILE"
  FRESH=1
fi

php artisan migrate --force

if [ "$FRESH" = "1" ]; then
  php artisan db:seed --force
fi

exec php artisan serve --host=0.0.0.0 --port=8000
