const express = require('express'); //CRIAÇÃO/INICIALIZAÇÃO DO FRAMEORK EXPRESS
const path = require('path'); //FERRAMENTA QUE GARANTE QUE O SISTEMA FUNCIONE EM QUALQUER SISTEMA OPERACIONAL

const app = express(); //EXECUTAMOS O EXPRESSS E O APP É A NOSSA APLICAÇÃO
app.use(express.urlencoded({ extended: true })); //FUNCIONALIDADE NATIVA DO EXPRESS PARA PEGAR OS DADOS DO USUÁRIO, TRTABALHANDO DA MESMA FORMA QUE O BODYPARSER
const port = 3001; //É A PORTA COMUM DE SERVIDORES EM TESTE

app.get('/', (req, res) => { //ROTA PRINCIPAL, POIS ELA RODA A PÁGINA HTML
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => { //EXECUTAR PARA SABER SE O SERVIDOR ESTÁ FUNCIONANDO CORRETAMENTE
  console.log(`Servidor rodando com sucesso em http://localhost:${port}`);
});

app.post('/calcular', (req, res) => { //ROTA PARA SOLICITAR OS DADOS DO USUÁRIO
    // 1. Pegar os dados do corpo da requisição
    const nome = req.body.nome;
    const alturaStr = req.body.altura;
    const pesoStr = req.body.peso;

    // 2. Converter texto para números, tratando a vírgula
    const altura = parseFloat(alturaStr.replace(',', '.'));
    const peso = parseFloat(pesoStr.replace(',', '.'));

    // 3. Calcular o IMC
    const imc = peso / (altura * altura);

    // 4. Determinar a categoria com base na tabela
    let categoria = ''; // Cria uma variável vazia para a categoria

    if (imc < 16) {
        categoria = 'Baixo peso (grau I)';
    } else if (imc >= 16 && imc < 17) { 
        categoria = 'Baixo peso (grau II)';
    } else if (imc >= 17 && imc < 18.5) { 
        categoria = 'Baixo peso (grau III)';
    } else if (imc >= 18.5 && imc < 25) { 
        categoria = 'Peso adequado';
    } else if (imc >= 25 && imc < 30) { 
        categoria = 'Sobrepeso';
    } else if (imc >= 30 && imc < 35) { 
        categoria = 'Obesidade (grau I)';
    } else if (imc >= 35 && imc < 40) { 
        categoria = 'Obesidade (grau II)';
    } else { 
        categoria = 'Obesidade (grau III)';
    }

    // 5. Enviar a página de resultado de volta para o navegador //O USUÁRIO VAI RECEBER A CLASSIFICAÇÃO DA CATEGORIA DO PESO E O SEU NOME
    res.send(` 
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Resultado do IMC</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');
                body { font-family: 'Poppins', sans-serif; background: linear-gradient(to right, #6a11cb, #2575fc); display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; color: white; }
                .container { background-color: rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); padding: 2.5rem; border-radius: 15px; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15); width: 100%; max-width: 450px; text-align: center; border: 1px solid rgba(255, 255, 255, 0.2); }
                h1 { margin-bottom: 1rem; }
                p { font-size: 1.2rem; margin: 1rem 0; }
                .resultado { font-size: 1.5rem; font-weight: 600; color: #fdda0d; }
                a { display: inline-block; margin-top: 1.5rem; text-decoration: none; background-color: #fdda0d; color: #333; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 600; transition: transform 0.2s ease; }
                a:hover { transform: scale(1.05); }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Olá, ${nome}!</h1>
                <p>Seu IMC é:</p>
                <p class="resultado">${imc.toFixed(2)}</p>
                <p>Sua classificação é:</p>
                <p class="resultado">${categoria}</p>
                <a href="/">Calcular Novamente</a>
            </div>
        </body>
        </html>
    `);
});