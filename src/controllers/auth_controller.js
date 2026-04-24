const jwt = require("jsonwebtoken");
const bycrypt = require("bcryptjs");

//simular um banco de dados
const users = [
    {
        id:"user_1",
        email:"joao@gmail.com",
        //hash de: senha123
        password: "$2a$10$xvqtBdw...",
        role: "admin"
    }
]

const login = async (req, res) => {
    try {
        const {email, password} = req.body;

        //1. encontrar o usuário
        const user = users.find((u) => u.email === email);
        if (!user) {
            return res.status(401).json({message: "Credenciais inválidas"});
        }
        //2 verificar senha com bcrypt
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return res.status(401).json({message: "Credenciais inválidas"});
        }
        //3. gerar JWT
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRES_IN,
        });

        //4. Retornar o token JWT
        res.status(200).json({
            message: "Login Realizado com sucesso",
            token,
            user: {id: user.id, email: user.email, role: user.role},
        });
    } catch (error) {
        res.status(500).json({message: "Erro Interno"});
    }

 }
