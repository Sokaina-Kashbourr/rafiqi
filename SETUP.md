# Setup Guide

Complete setup guide for Rafiq Platform monorepo.

## Initial Setup

### 1. Install Root Dependencies

```bash
npm install
```

This installs `concurrently` for running both apps simultaneously.

### 2. Backend Setup

```bash
cd apps/backend

# Install PHP dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Create database (MySQL example)
mysql -u root -p
CREATE DATABASE rafiq_platform;

# Run migrations
php artisan migrate --seed

# Create storage link (if needed)
php artisan storage:link
```

### 3. Frontend Setup

```bash
cd apps/frontend

# Initialize React (choose one method)
# Option 1: Vite (Recommended)
npm create vite@latest . -- --template react

# Option 2: Create React App
npx create-react-app .

# Option 3: Next.js
npx create-next-app@latest .

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env and set:
# VITE_API_URL=http://localhost:8000/api
```

## Development

### Run Both Applications

From the root directory:

```bash
npm run dev
```

This starts:
- Backend: http://localhost:8000
- Frontend: http://localhost:3000 (or 5173 for Vite)

### Run Separately

**Backend:**
```bash
npm run dev:backend
# or
cd apps/backend && php artisan serve
```

**Frontend:**
```bash
npm run dev:frontend
# or
cd apps/frontend && npm run dev
```

## Environment Configuration

### Backend (.env)

Key variables to configure:

```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SANCTUM_STATEFUL_DOMAINS=localhost,localhost:3000,localhost:5173

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_DATABASE=rafiq_platform
DB_USERNAME=root
DB_PASSWORD=your_password
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:8000/api
```

## Web Server Configuration

### Apache

Point document root to `apps/backend/public`:

```apache
<VirtualHost *:80>
    ServerName rafiq.local
    DocumentRoot "C:/laragon/www/rafiq_platform/apps/backend/public"
    
    <Directory "C:/laragon/www/rafiq_platform/apps/backend/public">
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

### Nginx

```nginx
server {
    listen 80;
    server_name rafiq.local;
    root /path/to/rafiq_platform/apps/backend/public;
    
    index index.php;
    
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
    
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_index index.php;
        include fastcgi_params;
    }
}
```

## Troubleshooting

### CORS Issues

If you encounter CORS errors:

1. Check `apps/backend/config/sanctum.php` - ensure frontend URL is in `stateful` array
2. Check `apps/backend/.env` - verify `SANCTUM_STATEFUL_DOMAINS` includes your frontend URL
3. Clear cache: `php artisan config:clear`

### Database Connection Issues

1. Verify database credentials in `.env`
2. Check database exists: `mysql -u root -p -e "SHOW DATABASES;"`
3. Test connection: `php artisan tinker` then `DB::connection()->getPdo();`

### Frontend Can't Connect to API

1. Verify `VITE_API_URL` in `apps/frontend/.env`
2. Check backend is running on correct port
3. Check browser console for errors
4. Verify CORS configuration

## Production Deployment

### Backend

1. Set `APP_ENV=production` in `.env`
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Run `php artisan migrate --force`
5. Point web server to `apps/backend/public`

### Frontend

1. Build: `npm run build:frontend`
2. Deploy `apps/frontend/dist` to static hosting
3. Update `VITE_API_URL` to production API URL
4. Configure CDN if needed

## Next Steps

1. Initialize React in `apps/frontend/`
2. Set up API service layer
3. Implement authentication flow
4. Build UI components
5. Integrate with backend API

