# EduCMS — Backend API

Système de gestion de contenu éducatif (projet de master). API RESTful en Node.js/Express, PostgreSQL, cache Redis optionnel, authentification JWT et contrôle d'accès basé sur les rôles.

## Stack

- **Serveur** : Node.js, Express.js
- **Base de données** : PostgreSQL (+ Redis pour le cache, optionnel)
- **Auth** : JWT (access + refresh tokens), bcrypt
- **Upload** : Multer
- **Validation** : express-validator
- **Logs** : Winston + Morgan

## Démarrage rapide

```bash
npm install
cp .env.example .env      # puis renseigne DB_PASSWORD, JWT_SECRET, etc.
npm run migrate           # crée les tables + données de démo
npm run dev                # démarre en mode développement (nodemon)
```

L'API écoute par défaut sur `http://localhost:5000`, sous le préfixe `/api/v1`.

## Structure du projet

```
educms-backend/
├── src/
│   ├── config/       database.js, redis.js
│   ├── controllers/  logique métier par ressource
│   ├── middleware/   auth, validation, upload, gestion d'erreurs
│   ├── models/       accès aux données (User, Post, Category, Tag, Comment, Media)
│   ├── routes/       définition des endpoints Express
│   ├── services/      emailService, cacheService
│   ├── database/     schema.sql, migrate.js
│   ├── utils/        logger.js, helpers.js
│   └── app.js
├── server.js
└── uploads/
```

## Rôles et permissions

| Rôle       | Droits |
|------------|--------|
| admin      | Accès complet (utilisateurs, contenu, modération) |
| editor     | Gère tout le contenu et modère les commentaires |
| author     | Crée/modifie ses propres articles |
| subscriber | Lecture + commentaires |

## Principaux endpoints

- `POST /api/v1/auth/register`, `/login`, `/refresh`, `GET /me`
- `GET/POST/PUT/DELETE /api/v1/posts`
- `GET/POST/PUT/DELETE /api/v1/categories`
- `GET/POST/DELETE /api/v1/tags`
- `GET/POST /api/v1/comments`, `PATCH /:id/moderate`
- `GET/POST/PUT/DELETE /api/v1/media`
- `GET/PUT/DELETE /api/v1/users`

## Points à compléter (pistes de master)

1. Panneau d'administration React (voir `docs/next-steps.md` conceptuel du projet)
2. Upload vers AWS S3 au lieu du disque local
3. Recherche plein texte avec Elasticsearch
4. Édition collaborative en temps réel (WebSockets)
5. Documentation API avec Swagger/OpenAPI
6. Suite de tests unitaires et d'intégration (Jest + Supertest)
7. Tableau de bord analytique
8. Déploiement (Heroku ou équivalent cloud)

## Sécurité déjà en place

- Hachage bcrypt des mots de passe
- JWT signés avec expiration + refresh token séparé
- Contrôle d'accès basé sur les rôles (middleware `authorize`)
- Validation stricte des entrées (express-validator)
- En-têtes de sécurité via Helmet
- Rate limiting sur `/api`
- Requêtes paramétrées (protection injection SQL)
