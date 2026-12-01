import express from 'express'
import conexao from "./db.js"

const app = express()
const PORTA = 3000;

//Permite Ler Json enviado pelo front-end
app.use(express.json())

//Serve os arquivos HTML, CSS e JS da data pasta public
app.use(express.static('public'))

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`)
})

//ROTA DE CADASTRO (POST)
app.post("/api/cadastrar", async (req, res) => {
    const nome = req.body.nome;
    const email = req.body.email;
    const senha = req.body.senha;

    //Verificar se algum campo está vazio
    if (!nome || !email || !senha) {
        return res.status(400).json({
            mensagem: "preencha todos os campos!"
        })
    }

    try {
        const sql = "INSERT INTO usuarios(nome, email, senha) VALUES (?,?,?)"
        await conexao.query(sql, [nome, email, senha])
        res.status(201).json({
            mensagem:'Usuário cadastrado com sucesso'
        })

    } catch (erro) {
        //Verifica se o erro ocorreu porque já existe um
        //registro com o mesmo valor em um campo único
        //(por exemplo, email)
        if(erro.code == "ER_DUP_ENTRY"){
            return res.status(400).json({
                mensagem: "Este email já está cadastrado"
            })
        }
    }
})

//ROTA DE LOGIN (POST)
app.post("/api/login", async (req,res) => {
    const email = req.body.email;
    const senha = req.body.senha;

    if(!email || !senha ) {
        return res.status(400).json({
            mensagem: "Informe email e senha"
        });
    }
    try {
        const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?"
        const[linhas] = await conexao.query(sql, [email, senha]);
        if(linhas.length > 0){
            const usuario = linhas [0]
            res.status(200).json({
                mensagem: "Bem vindo, " + usuario.nome + " !",
                usuario: {id:usuario.id, nome:usuario.nome, email:usuario.email}
            });
        } else {
            res.status(401).json({mensagem: "Email ou senha incorretos"})
        }
    } catch (erro) {
        res.status(500).json({mensagem: "Erro no servidor ao tentar logar"})
    }
})