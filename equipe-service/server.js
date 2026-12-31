
const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const joueurs = [];

const SECRET_KEY = "clubfootball_secret123";

// Middleware pour verifier le JWT
const verifierToken = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).send("Token manquant");
    }

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(401).send("Token invalide");
        }

        req.user = decoded;
        next();
    });
};

// Middleware pour verifier le role admin
const verifierAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).send("Accès réservé à l'admin");
    }

    next();
};

// Route accueil
app.get("/", (req, res) => {
    res.send("Equipe Service fonctionne");
});

// Afficher tous les joueurs
app.get("/joueurs", verifierToken, (req, res) => {
    res.json(joueurs);
});

// Ajouter un joueur (Admin seulement)
app.post("/joueurs", verifierToken, verifierAdmin, (req, res) => {
    const nouveauJoueur = req.body;

    joueurs.push(nouveauJoueur);

    res.status(201).json(nouveauJoueur);
});

// Modifier un joueur (Admin seulement)
app.put("/joueurs/:id", verifierToken, verifierAdmin, (req, res) => {
    const id = req.params.id;

    const joueur = joueurs.find(j => j.id == id);

    if (!joueur) {
        return res.status(404).send("Joueur introuvable");
    }

    Object.assign(joueur, req.body);

    res.json(joueur);
});

// Supprimer un joueur (Admin seulement)
app.delete("/joueurs/:id", verifierToken, verifierAdmin, (req, res) => {
    const id = req.params.id;

    const index = joueurs.findIndex(j => j.id == id);

    if (index === -1) {
        return res.status(404).send("Joueur introuvable");
    }

    joueurs.splice(index, 1);

    res.send("Joueur supprimé avec succès");
});

const PORT = 3002;

app.listen(PORT, () => {
    console.log(`Equipe Service running on port ${PORT}`);
});
