const express = require("express");
const router = express.Router();
const { authenticate, authorize } = require("../middlewares/auth_middleware");

// Rota Pública - Qualquer um pode acessar
router.get("/public", (req, res) => {
    res.json({ message: "Conteúdo Público"});
});

// Rota Protegida - Precisa estar logado
router.get("/profile", authenticate, (req, res) => {
    res.json({ user: req.user}); // res.user vem do middleware de autenticação
});

// Rota Admin - Apenas role 'admin'
router.delete("/users/:id", authenticate, authorize("admin"), (req, res) => {
    res.json({ message: "Usuário deletado"})
});