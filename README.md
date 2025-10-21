# Backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed

# Frontend
npm install
npm run build

# Dev servers (run in separate terminals)
php artisan serve
npm run dev
