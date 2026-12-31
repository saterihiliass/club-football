const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());
const paiements = [];

const SECRET_KEY = "clubfootball_secret123";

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

const verifierAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).send("Accès réservé à l'admin");
    }

    next();
};

app.get("/", (req, res) => {
    res.send("Paiement Service fonctionne");
});


app.get("/paiements/mes-paiements", verifierToken, (req, res) => {
    if (req.user.role === "admin") {
        return res.json(paiements);
    }

    const mesPaiements = paiements.filter(
        p => p.joueurEmail === req.user.id
    );

    res.json(mesPaiements);
});

app.post("/paiements", verifierToken, verifierAdmin, (req, res) => {
const nouveauPaiement = req.body;
paiements.push(nouveauPaiement);
res.status(201).json(nouveauPaiement);

});

app.put("/paiements/:id/payer", verifierToken, verifierAdmin, (req, res) => {
const id = req.params.id;

const paiement = paiements.find(p => p.id == id);
if (!paiement) {
    return res.status(404).send("Paiement introuvable");
}

paiement.statut = "payé";

res.json(paiement);

});

const PORT = 3003;

app.listen(PORT, () => {
    console.log(`Paiement Service running on port ${PORT}`);
});