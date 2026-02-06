# Afristream Frontend

Interface utilisateur moderne pour la plateforme de streaming Afristream.

## 🚀 Technologies

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling moderne
- **Video.js** - Lecteur vidéo VOD
- **HLS.js** - Streaming live
- **Axios** - Client HTTP
- **Framer Motion** - Animations

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build production
npm run build
npm start
```

## 🌐 Variables d'environnement

Créez un fichier `.env.local` :

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_HLS_URL=http://localhost:8080/hls
NEXT_PUBLIC_RTMP_URL=rtmp://localhost:1935/live
```

## 📁 Structure

```
app/
├── (auth)/
│   ├── login/          # Page de connexion
│   └── register/       # Page d'inscription
├── videos/
│   ├── page.tsx        # Liste des vidéos
│   └── [id]/           # Player vidéo
├── lives/
│   └── page.tsx        # Lives en cours
├── live/
│   └── [id]/           # Player live
├── upload/             # Upload vidéo (créateurs)
├── go-live/            # Lancer un live (créateurs)
└── page.tsx            # Homepage

components/
├── Navbar.tsx          # Navigation
└── ...

contexts/
└── AuthContext.tsx     # Gestion authentification

lib/
└── axios.ts            # Client API
```

## 🎨 Fonctionnalités

### Utilisateurs
- ✅ Inscription / Connexion
- ✅ Regarder des vidéos
- ✅ Regarder des lives
- ✅ Système d'abonnement premium

### Créateurs
- ✅ Upload de vidéos
- ✅ Lancer des lives (OBS)
- ✅ Gestion de chaîne
- ✅ Statistiques

## 🔴 Configuration OBS pour le Live

1. Ouvrir OBS Studio
2. Paramètres → Stream
3. Service: Custom
4. URL: `rtmp://localhost:1935/live`
5. Stream Key: (généré sur /go-live)

## 🎯 Pages principales

- `/` - Homepage
- `/videos` - Liste des vidéos
- `/videos/[id]` - Player vidéo
- `/lives` - Lives en cours
- `/live/[id]` - Player live
- `/upload` - Upload vidéo
- `/go-live` - Lancer un live
- `/login` - Connexion
- `/register` - Inscription

## 🛠️ Développement

Le frontend communique avec le backend via l'API REST.

Endpoints utilisés :
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/videos`
- `POST /api/videos/upload`
- `GET /api/lives`
- `POST /api/lives/create`

## 📱 Responsive

L'interface est entièrement responsive :
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## 🎨 Design System

Couleurs principales :
- Primary: Rouge (#ef4444)
- Dark: Gris foncé (#0f172a)
- Accents: Dégradés dynamiques

## 📄 License

MIT
