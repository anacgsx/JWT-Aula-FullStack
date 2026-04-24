const jwt = require("jsonwebtoken");

// Midleware de Autenticação
const authenticate = (req, res, next) =>{
    const authHeader = req.headers['authorization'];

    // Verificar se o header existe
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({message: " Token não foi encontado"});
    }
    const token = authHeader.split(" ")[1];

    try {
        //verificar e decodificar o token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; //Disponivel no controller
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({message: " Token Expirado"});
        }
        res.status(403).json({message: "Token Inválido"});
    }
};

//Middleware de autorização por role
const authorize = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({
            message: "Acesso Negado: Permissão Insuficiente"
        });
    }
    next();
};

module.exports = { authenticate, authorize};
