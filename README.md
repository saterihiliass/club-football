
# Club Football - Microservices

## Description
Application de gestion d'un club de football basée sur une architecture Microservices avec Node.js et Express.js.

Le projet contient trois services indépendants :

- **Auth Service** : inscription, connexion et authentification avec JWT.
- **Equipe Service** : gestion des joueurs (CRUD).
- **Paiement Service** : gestion des paiements des joueurs.

## Technologies utilisées
- Node.js
- Express.js
- JSON Web Token (JWT)
- Bcrypt
- Postman

## Structure du projet
```text
club-football/
│
├── auth-service/
│   ├── server.js
│   └── users.json
│
├── equipe-service/
│   └── server.js
│
├── paiement-service/
│   └── server.js
│
└── README.md
```

## Installation

Installer les dépendances dans chaque service :

```bash
cd auth-service
npm install

cd ../equipe-service
npm install

cd ../paiement-service
npm install
```

## Lancement des services

Ouvrir trois terminaux différents.

**Terminal 1 : Auth Service**
```bash
cd auth-service
node server.js
```
Port : 3001

**Terminal 2 : Equipe Service**
```bash
cd equipe-service
node server.js
```
Port : 3002

**Terminal 3 : Paiement Service**
```bash
cd paiement-service
node server.js
```
Port : 3003

## Authentification

L'application utilise JWT pour sécuriser les routes.

Les mots de passe sont protégés avec Bcrypt.

Deux rôles sont disponibles :
- admin
- joueur

## Tests

Les API peuvent être testées avec Postman.
