const express = require("express");
const fs = require("fs");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "clubfootball_secret123";

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log("Request received:", req.method, req.url);
    next();
});

const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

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

// Inscription
app.post("/register", async (req, res) => {
    const nom = req.body.nom;
    const email = req.body.email;
    const motDePasse = req.body.motDePasse;
    const role = req.body.role;

    if (!nom || !email || !motDePasse || !role) {
        return res.status(400).send("Tous les champs sont obligatoires");
    }

    if (role !== "admin" && role !== "joueur") {
        return res.status(400).send("Role invalide");
    }

    const userExiste = users.find(u => u.email === email);

    if (userExiste) {
        return res.status(400).send("Email déjà utilisé");
    }

    const hash = await bcrypt.hash(motDePasse, 10);

    users.push({
        nom: nom,
        email: email,
        motDePasse: hash,
        role: role
    });

    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

    res.send("Inscription réussie");
});

// Connexion
app.post("/login", async (req, res) => {
    const email = req.body.email;
    const motDePasse = req.body.motDePasse;

    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(401).send("Email incorrect");
    }

    const passwordCorrect = await bcrypt.compare(
        motDePasse,
        user.motDePasse
    );

    if (!passwordCorrect) {
        return res.status(401).send("Mot de passe incorrect");
    }

    const token = jwt.sign(
        {
            id: user.email,
            role: user.role
        },
        SECRET_KEY,
        { expiresIn: "1h" }
    );

    res.json({ token: token });
});

// Profil utilisateur
app.get("/profile", verifierToken, (req, res) => {
    res.json({
        message: "Bienvenue dans votre profil",
        user: req.user
    });
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Auth Service running on port ${PORT}`);
});
