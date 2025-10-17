const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para processar JSON
app.use(express.json());

// Banco de dados em memória (array)
let produtos = [];
let proximoId = 1;

// ========================================
// ROTAS CRUD
// ========================================

// ➕ POST /produtos - Cadastrar novo produto
app.post('/produtos', (req, res) => {
  const { nome, preco } = req.body;
  
  // Validação básica
  if (!nome || preco === undefined) {
    return res.status(400).json({ 
      erro: 'Nome e preço são obrigatórios' 
    });
  }
  
  if (typeof preco !== 'number') {
    return res.status(400).json({ 
      erro: 'O preço deve ser um número' 
    });
  }
  
  const novoProduto = {
    id: proximoId++,
    nome: nome,
    preco: preco
  };
  
  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

// 📋 GET /produtos - Listar todos os produtos
app.get('/produtos', (req, res) => {
  res.status(200).json(produtos);
});

// 🔍 GET /produtos/:id - Buscar produto por ID
app.get('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find(p => p.id === id);
  
  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }
  
  res.status(200).json(produto);
});

// 🔄 PUT /produtos/:id - Atualizar todos os dados do produto
app.put('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const { nome, preco } = req.body;
  
  const produto = produtos.find(p => p.id === id);
  
  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }
  
  // PUT requer todos os campos
  if (!nome || preco === undefined) {
    return res.status(400).json({ 
      erro: 'Nome e preço são obrigatórios para atualização completa' 
    });
  }
  
  if (typeof preco !== 'number') {
    return res.status(400).json({ 
      erro: 'O preço deve ser um número' 
    });
  }
  
  // Atualizar todos os campos
  produto.nome = nome;
  produto.preco = preco;
  
  res.status(200).json(produto);
});

// ✏️ PATCH /produtos/:id - Atualizar produto parcialmente
app.patch('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const { nome, preco } = req.body;
  
  const produto = produtos.find(p => p.id === id);
  
  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }
  
  // Atualizar apenas os campos fornecidos
  if (nome !== undefined) {
    produto.nome = nome;
  }
  
  if (preco !== undefined) {
    if (typeof preco !== 'number') {
      return res.status(400).json({ 
        erro: 'O preço deve ser um número' 
      });
    }
    produto.preco = preco;
  }
  
  res.status(200).json(produto);
});

// 🗑️ DELETE /produtos/:id - Excluir produto
app.delete('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = produtos.findIndex(p => p.id === id);
  
  if (indice === -1) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }
  
  produtos.splice(indice, 1);
  res.status(204).send();
});

// ========================================
// INICIALIZAÇÃO DO SERVIDOR
// ========================================

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📦 API de Produtos disponível!`);
  console.log(`\nRotas disponíveis:`);
  console.log(`  POST   /produtos      - Cadastrar novo produto`);
  console.log(`  GET    /produtos      - Listar todos os produtos`);
  console.log(`  GET    /produtos/:id  - Buscar produto por ID`);
  console.log(`  PUT    /produtos/:id  - Atualizar todos os dados`);
  console.log(`  PATCH  /produtos/:id  - Atualizar parcialmente`);
  console.log(`  DELETE /produtos/:id  - Excluir produto`);
});