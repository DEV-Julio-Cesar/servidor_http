// ============================================
// IMPORTAÇÃO DOS MÓDULOS NATIVOS DO NODE.JS
// ============================================
import http from 'http'  // Módulo HTTP nativo para criar o servidor web
import fs from 'fs'      // Módulo File System para ler arquivos do sistema

// ============================================
// CONFIGURAÇÕES DO SERVIDOR
// ============================================
const PORTA = 3000
const HOST = 'localhost'

// Array para armazenar os alunos cadastrados em memória
// Em produção, isso seria substituído por um banco de dados
let alunos = []

// ============================================
// CRIAÇÃO DO SERVIDOR HTTP
// ============================================
// O método createServer recebe uma função callback que será executada
// toda vez que o servidor receber uma requisição HTTP
const server = http.createServer((req, res) => {
    
    // Log para acompanhar as requisições recebidas (útil para debug)
    console.log(`Requisição recebida: ${req.method} ${req.url}`)
    
    // ============================================
    // ROTEAMENTO MANUAL COM IF/ELSE
    // ============================================
    // Verificamos a URL e o método HTTP para determinar qual ação executar
    
    // ROTA 1: GET / - Página inicial
    if (req.url === '/' && req.method === 'GET') {
        // Define o status HTTP 200 (sucesso) e o tipo de conteúdo como HTML
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        
        // Retorna uma página HTML simples como resposta
        res.end(`
            <!DOCTYPE html>
            <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Sistema de Gestão de Alunos</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        max-width: 800px;
                        margin: 50px auto;
                        padding: 20px;
                        background-color: #f4f4f4;
                    }
                    h1 {
                        color: #333;
                        text-align: center;
                    }
                    .menu {
                        background-color: white;
                        padding: 20px;
                        border-radius: 8px;
                        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    }
                    .menu a {
                        display: block;
                        padding: 10px;
                        margin: 10px 0;
                        background-color: #007bff;
                        color: white;
                        text-decoration: none;
                        border-radius: 4px;
                        text-align: center;
                    }
                    .menu a:hover {
                        background-color: #0056b3;
                    }
                </style>
            </head>
            <body>
                <h1>📚 Sistema de Gestão de Alunos</h1>
                <div class="menu">
                    <h2>Menu Principal</h2>
                    <a href="/cadastro">➕ Cadastrar Novo Aluno</a>
                    <a href="/alunos/json">📋 Ver Alunos (JSON)</a>
                </div>
            </body>
            </html>
        `)
    } 
    
    // ROTA 2: GET /cadastro - Página com formulário de cadastro
    else if (req.url === '/cadastro' && req.method === 'GET') {
        // Define o cabeçalho da resposta como HTML
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        
        // Lê o arquivo cadastro.html do sistema de arquivos de forma síncrona
        // e envia como resposta para o cliente
        res.end(fs.readFileSync('cadastro.html', 'utf-8'))
    } 
    
    // ROTA 3: GET /alunos/json - Retorna todos os alunos em formato JSON
    else if (req.url === '/alunos/json' && req.method === 'GET') {
        // Define o cabeçalho da resposta como JSON
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
        
        // Converte o array de alunos para JSON e envia como resposta
        // JSON.stringify transforma objetos JavaScript em string JSON
        res.end(JSON.stringify(alunos, null, 2)) // O parâmetro 2 formata o JSON com indentação
    } 
    
    // ROTA 4: POST /aluno - Recebe os dados do formulário e cadastra o aluno
    else if (req.url === '/aluno' && req.method === 'POST') {
        
        // Variável para armazenar os dados recebidos do formulário
        let dados = ''
        
        // EVENTO 'data': É disparado quando um chunk (pedaço) de dados é recebido
        // Como os dados podem vir em múltiplos pacotes, precisamos concatená-los
        req.on('data', (chunk) => {
            // Converte o buffer de bytes em string UTF-8 e concatena
            dados += chunk.toString('utf-8')
            console.log('Recebendo dados do formulário...')
        })
        
        // EVENTO 'end': É disparado quando todos os dados foram recebidos
        req.on('end', () => {
            console.log('Dados completos recebidos:', dados)
            
            // URLSearchParams é uma classe nativa do Node.js que facilita
            // o parsing de dados no formato application/x-www-form-urlencoded
            // Exemplo: "matricula=123&nome=João&telefone=999999999&email=joao@email.com&curso=DS"
            const dadosAluno = new URLSearchParams(dados)
            
            // Extrai os valores individuais usando o método .get()
            const novoAluno = {
                matricula: dadosAluno.get('matricula'),
                nome: dadosAluno.get('nome'),
                telefone: dadosAluno.get('telefone'),
                email: dadosAluno.get('email'),
                curso: dadosAluno.get('curso')
            }
            
            // Adiciona o novo aluno ao array de alunos
            alunos.push(novoAluno)
            console.log('Aluno cadastrado com sucesso:', novoAluno)
            
            // Define o cabeçalho da resposta como HTML
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
            
            // Retorna uma página HTML confirmando o cadastro com os dados recebidos
            res.end(`
                <!DOCTYPE html>
                <html lang="pt-br">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Cadastro Confirmado</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            max-width: 600px;
                            margin: 50px auto;
                            padding: 20px;
                            background-color: #f4f4f4;
                        }
                        .confirmacao {
                            background-color: white;
                            padding: 30px;
                            border-radius: 8px;
                            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                        }
                        h1 {
                            color: #28a745;
                            text-align: center;
                        }
                        .dados {
                            background-color: #f8f9fa;
                            padding: 15px;
                            border-left: 4px solid #28a745;
                            margin: 20px 0;
                        }
                        .dados p {
                            margin: 10px 0;
                        }
                        .dados strong {
                            color: #333;
                        }
                        .botoes {
                            text-align: center;
                            margin-top: 20px;
                        }
                        .botoes a {
                            display: inline-block;
                            padding: 10px 20px;
                            margin: 5px;
                            background-color: #007bff;
                            color: white;
                            text-decoration: none;
                            border-radius: 4px;
                        }
                        .botoes a:hover {
                            background-color: #0056b3;
                        }
                    </style>
                </head>
                <body>
                    <div class="confirmacao">
                        <h1>✅ Aluno Cadastrado com Sucesso!</h1>
                        <div class="dados">
                            <h3>Dados do Aluno:</h3>
                            <p><strong>Matrícula:</strong> ${novoAluno.matricula}</p>
                            <p><strong>Nome:</strong> ${novoAluno.nome}</p>
                            <p><strong>Telefone:</strong> ${novoAluno.telefone}</p>
                            <p><strong>E-mail:</strong> ${novoAluno.email}</p>
                            <p><strong>Curso:</strong> ${novoAluno.curso}</p>
                        </div>
                        <div class="botoes">
                            <a href="/cadastro">Cadastrar Outro Aluno</a>
                            <a href="/alunos/json">Ver Todos os Alunos</a>
                            <a href="/">Voltar ao Início</a>
                        </div>
                    </div>
                </body>
                </html>
            `)
        })
    } 
    
    // ROTA PADRÃO: 404 - Página não encontrada
    else {
        // Define o status HTTP 404 (não encontrado)
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        
        // Retorna uma página de erro 404
        res.end(`
            <!DOCTYPE html>
            <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Página não encontrada</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        text-align: center;
                        margin-top: 100px;
                    }
                    h1 { color: #dc3545; }
                    a {
                        color: #007bff;
                        text-decoration: none;
                    }
                </style>
            </head>
            <body>
                <h1>❌ 404 - Página não encontrada!</h1>
                <p>A rota <strong>${req.url}</strong> não existe no servidor.</p>
                <p><a href="/">Voltar para a página inicial</a></p>
            </body>
            </html>
        `)
    }
})

// ============================================
// INICIALIZAÇÃO DO SERVIDOR
// ============================================
// O método listen inicia o servidor na porta e host especificados
// O callback é executado quando o servidor está pronto para receber requisições
server.listen(PORTA, HOST, () => {
    console.log('===========================================')
    console.log('🚀 Servidor HTTP iniciado com sucesso!')
    console.log(`📡 Rodando em: http://${HOST}:${PORTA}`)
    console.log('===========================================')
    console.log('Rotas disponíveis:')
    console.log(`  GET  /              - Página inicial`)
    console.log(`  GET  /cadastro      - Formulário de cadastro`)
    console.log(`  POST /aluno         - Cadastrar aluno`)
    console.log(`  GET  /alunos/json   - Listar alunos (JSON)`)
    console.log('===========================================')
})