# 📚 Sistema de Gestão de Alunos - Servidor HTTP Nativo

## 📋 Descrição do Projeto

Este projeto implementa um servidor web utilizando **apenas o módulo nativo `http` do Node.js**, sem frameworks como Express. O servidor gerencia informações de estudantes (matrícula, nome, telefone, e-mail e curso) através de rotas HTTP com roteamento manual usando `if/else`.

## 🎯 Objetivos da Atividade

- ✅ Criar servidor HTTP usando apenas módulos nativos do Node.js
- ✅ Implementar roteamento manual com `if/else`
- ✅ Gerenciar dados de alunos (CRUD básico)
- ✅ Trabalhar com eventos `req.on('data')` e `req.on('end')`
- ✅ Processar dados de formulário com `URLSearchParams`
- ✅ Retornar respostas em HTML e JSON

## 🚀 Como Executar

### 1. Instalar dependências (opcional - apenas para desenvolvimento)
```bash
npm install
```

### 2. Iniciar o servidor
```bash
npm start
```

Ou para desenvolvimento com auto-reload:
```bash
npm run dev
```

### 3. Acessar o sistema
Abra o navegador em: **http://localhost:3000**

## 🛣️ Rotas Implementadas

### 1. `GET /` - Página Inicial
- **Descrição**: Retorna uma página HTML simples com menu de navegação
- **Resposta**: HTML
- **Teste**: Acesse `http://localhost:3000/` no navegador

### 2. `GET /cadastro` - Formulário de Cadastro
- **Descrição**: Retorna uma página HTML com formulário para cadastro de aluno
- **Campos**: Matrícula, Nome, Telefone, E-mail, Curso
- **Resposta**: HTML (arquivo `cadastro.html`)
- **Teste**: Acesse `http://localhost:3000/cadastro` no navegador

### 3. `POST /aluno` - Cadastrar Aluno
- **Descrição**: Recebe os dados do formulário e cadastra o aluno
- **Método**: POST
- **Content-Type**: `application/x-www-form-urlencoded`
- **Corpo da requisição**:
  ```
  matricula=2024001&nome=João da Silva&telefone=(11) 98765-4321&email=joao@email.com&curso=DS
  ```
- **Resposta**: HTML confirmando o cadastro com os dados recebidos
- **Teste**: Preencha o formulário em `/cadastro` e clique em "Cadastrar"

### 4. `GET /alunos/json` - Listar Alunos (JSON)
- **Descrição**: Retorna um array com todos os alunos cadastrados
- **Resposta**: JSON
- **Content-Type**: `application/json`
- **Exemplo de resposta**:
  ```json
  [
    {
      "matricula": "2024001",
      "nome": "João da Silva",
      "telefone": "(11) 98765-4321",
      "email": "joao@email.com",
      "curso": "Desenvolvimento de Sistemas"
    }
  ]
  ```
- **Teste**: Acesse `http://localhost:3000/alunos/json` no navegador

## 🔍 Conceitos Importantes Implementados

### 1. **Roteamento Manual com `if/else`**
```javascript
if (req.url === '/' && req.method === 'GET') {
    // Lógica para página inicial
} else if (req.url === '/cadastro' && req.method === 'GET') {
    // Lógica para formulário
} else if (req.url === '/aluno' && req.method === 'POST') {
    // Lógica para cadastro
}
```

### 2. **Eventos de Requisição HTTP**
```javascript
// Evento 'data': recebe chunks de dados
req.on('data', (chunk) => {
    dados += chunk.toString('utf-8')
})

// Evento 'end': todos os dados foram recebidos
req.on('end', () => {
    // Processar dados completos
})
```

### 3. **Processamento de Dados com URLSearchParams**
```javascript
const dadosAluno = new URLSearchParams(dados)
const nome = dadosAluno.get('nome')
const email = dadosAluno.get('email')
```

### 4. **Cabeçalhos HTTP**
```javascript
// Resposta HTML
res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })

// Resposta JSON
res.writeHead(200, { 'Content-Type': 'application/json' })

// Página não encontrada
res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
```

## 📝 Estrutura de Dados

### Objeto Aluno
```javascript
{
    matricula: "2024001",
    nome: "João da Silva",
    telefone: "(11) 98765-4321",
    email: "joao.silva@email.com",
    curso: "Desenvolvimento de Sistemas"
}
```

## 🧪 Testando o Sistema

### Opção 1: Navegador
1. Acesse `http://localhost:3000`
2. Clique em "Cadastrar Novo Aluno"
3. Preencha o formulário
4. Clique em "Cadastrar Aluno"
5. Veja a confirmação
6. Acesse `/alunos/json` para ver todos os alunos

### Opção 2: Arquivo de Testes HTTP
Use o arquivo `teste_alunos.http` com a extensão REST Client do VS Code

### Opção 3: cURL (linha de comando)
```bash
# Cadastrar aluno
curl -X POST http://localhost:3000/aluno \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "matricula=2024001&nome=João da Silva&telefone=(11) 98765-4321&email=joao@email.com&curso=DS"

# Listar alunos
curl http://localhost:3000/alunos/json
```

## 📚 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Módulo `http`** - Servidor HTTP nativo
- **Módulo `fs`** - Leitura de arquivos
- **URLSearchParams** - Parsing de dados de formulário
- **HTML5 + CSS3** - Interface do usuário

## ⚠️ Observações Importantes

1. **Armazenamento em Memória**: Os dados são armazenados em um array na memória. Ao reiniciar o servidor, todos os dados são perdidos.

2. **Sem Validação Avançada**: Este é um projeto educacional. Em produção, seria necessário:
   - Validação de dados no backend
   - Sanitização de inputs
   - Banco de dados persistente
   - Tratamento de erros robusto
   - Segurança (HTTPS, CORS, etc.)

3. **Módulos Nativos**: O projeto usa apenas módulos nativos do Node.js (`http`, `fs`), sem dependências externas.

## 🎓 Conceitos de Aprendizado

Este projeto demonstra:
- ✅ Funcionamento básico do protocolo HTTP
- ✅ Ciclo de requisição-resposta
- ✅ Roteamento manual sem frameworks
- ✅ Manipulação de eventos assíncronos
- ✅ Processamento de dados de formulários
- ✅ Diferença entre respostas HTML e JSON
- ✅ Estrutura básica de um servidor web

## 👨‍💻 Autor

Desenvolvido como atividade prática do curso técnico.

---

**Bons estudos! 🚀**
