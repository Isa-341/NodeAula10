const formCadastro = document.getElementById('form-cadastro');
const formLogin = document.getElementById('form-login');
const textoMensagem = document.getElementById('mensagem');

//Lógica da tela de Cadastro
if(formCadastro){
    formCadastro.addEventListener('submit', async function(evento){
        evento.preventDefault(); //Evita que a página recarregue

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        //Servidor fará a requisição para a rota /api/cadastrar
        const resposta = await fetch('/api/cadastrar', {
            method: 'POST',
            //Os dados que estou enviando estão no formato JSON.
            headers:{
                'Content-Type': 'application/json'
            },
            //Aqui é onde os dados são colocados dentro da requisição
            body: JSON.stringify({nome:nome, email:email, senha:senha})
        });

        //Espera a resposta chegar do backend e converte o JSON recebido
        const dados = await resposta.json();

        //Pega a propriedade mensagem do objeto recebido
        // e exibe o texto na página para o usuário
        textoMensagem.textContent = dados.mensagem;

        if(resposta.ok){
            formCadastro.reset();
        }
    });
}

//Lógica da tela de login
if(formLogin){
    formLogin.addEventListener("submit", async function(evento){
        evento.preventDefault()

        const email = document.getElementById("email").value
        const senha = document.getElementById("senha").value

        const resposta = await fetch("/api/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email: email, senha:senha})
        });

        const dados = await resposta.json();
        textoMensagem.textContent = dados.mensagem;

        if(resposta.ok){
            textoMensagem.style.color = "green"
        } else {
            textoMensagem.style.color = 'red';
        }
    })
}
