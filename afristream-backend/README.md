# Afristream Backend

API REST pour la plateforme de streaming Afristream.

## 🚀 Technologies

- **Node.js** & **Express**
- **TypeScript**
- **Prisma** (PostgreSQL)
- **JWT** (Authentification)
- **Multer** (Upload fichiers)
- **Nginx RTMP** (Live streaming)

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer la base de données et Nginx RTMP
docker-compose up -d

# Générer le client Prisma
npx prisma generate

# Appliquer les migrations
npx prisma migrate dev

# Lancer le serveur (dev)
npm run dev
```

## 🔑 Variables d'environnement

Créez un fichier `.env` :

```env
DATABASE_URL="postgresql://afristream:password123@localhost:5432/afristream?schema=public"
JWT_SECRET="votre_secret_jwt"
PORT=3001
MOMO_API_URL="https://sandbox.momodeveloper.mtn.com"
MOMO_USER_ID="..."
MOMO_API_SECRET="..."
MOMO_PRIMARY_KEY="..."
```

## 📚 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

### Vidéos
- `GET /api/videos` - Liste des vidéos
- `GET /api/videos/:id` - Détails vidéo
- `POST /api/videos/upload` - Upload (Créateur)
- `POST /api/videos/:id/view` - Incrémenter vue

### Lives
- `GET /api/lives` - Lives en cours
- `POST /api/lives/create` - Créer live (Créateur)
- `GET /api/lives/:id` - Détails live

### Paiements
- `POST /api/payments/initiate` - Initier paiement (MoMo/Celtiis)
- `POST /api/payments/webhook/momo` - Webhook MoMo

## 🎥 Live Streaming Flow

1. Créateur appelle `/api/lives/create` -> Reçoit `streamKey`
2. Configurer OBS : 
   - Server: `rtmp://localhost:1935/live`
   - Key: `streamKey`
3. Start streaming
4. Nginx appelle `/api/lives/webhook/publish`
5. Backend met à jour statut -> `LIVE`
6. Viewers regardent via HLS (`http://localhost:8080/hls/{streamKey}.m3u8`)

## 🐳 Docker

Le projet utilise Docker Compose pour :
- **PostgreSQL**: Base de données
- **Nginx RTMP**: Serveur de streaming

```bash
docker-compose up -d
```
