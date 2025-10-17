# 🧩 Atividade Prática 01 - CRUD de Produtos

API RESTful completa para gerenciamento de produtos usando **Node.js** e **Express**.

## 📋 Sobre o Projeto

Sistema que implementa as operações CRUD completas:
- ✅ **Create** (POST) - Cadastrar novos produtos
- ✅ **Read** (GET) - Listar e buscar produtos
- ✅ **Update** (PUT/PATCH) - Atualizar produtos existentes
- ✅ **Delete** (DELETE) - Excluir produtos

## 🚀 Como Executar

### 1. Instalar Dependências
```bash
npm install
```

### 2. Iniciar o Servidor
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

### 3. Para Desenvolvimento (com auto-reload)
```bash
npm run dev
```

## 🛣️ Rotas da API

| Método | Rota | Descrição | Status |
|--------|------|-----------|--------|
| `POST` | `/produtos` | Cadastra novo produto | 201 |
| `GET` | `/produtos` | Lista todos os produtos | 200 |
| `GET` | `/produtos/:id` | Busca produto por ID | 200 ou 404 |
| `PUT` | `/produtos/:id` | Atualiza todos os dados | 200 ou 404 |
| `PATCH` | `/produtos/:id` | Atualiza parcialmente | 200 ou 404 |
| `DELETE` | `/produtos/:id` | Exclui produto | 204 ou 404 |

## 📦 Estrutura de um Produto

```json
{
  "id": 1,
  "nome": "Notebook Dell",
  "preco": 3500.00
}
```

### Regras:
- **id**: Numérico, gerado automaticamente
- **nome**: String, obrigatório
- **preco**: Number, obrigatório

## 🧪 Testando com Postman

1. Importe o arquivo `CRUD_Produtos.postman_collection.json` no Postman
2. Execute as requisições na ordem sugerida
3. Cada requisição tem descrição e exemplo de uso

### Exemplos de Requisições:

#### 📝 Cadastrar Produto (POST)
```http
POST http://localhost:3000/produtos
Content-Type: application/json

{
  "nome": "Mouse Logitech",
  "preco": 89.90
}
```
**Retorna:** Status 201 + produto criado com ID

---

#### 📋 Listar Produtos (GET)
```http
GET http://localhost:3000/produtos
```
**Retorna:** Array com todos os produtos

---

#### 🔍 Buscar por ID (GET)
```http
GET http://localhost:3000/produtos/1
```
**Retorna:** Produto específico ou 404

---

#### 🔄 Atualizar Completo (PUT)
```http
PUT http://localhost:3000/produtos/1
Content-Type: application/json

{
  "nome": "Notebook HP",
  "preco": 3800.00
}
```
**Obs:** PUT exige nome **E** preço obrigatoriamente

---

#### ✏️ Atualizar Parcial (PATCH)
```http
PATCH http://localhost:3000/produtos/1
Content-Type: application/json

{
  "preco": 3200.00
}
```
**Obs:** PATCH permite enviar só o campo que quer atualizar

---

#### 🗑️ Excluir Produto (DELETE)
```http
DELETE http://localhost:3000/produtos/1
```
**Retorna:** Status 204 (sem corpo na resposta)

---

## ✅ Status Codes Implementados

- **200 OK** - Requisição bem-sucedida (GET, PUT, PATCH)
- **201 Created** - Produto criado com sucesso (POST)
- **204 No Content** - Produto excluído (DELETE)
- **400 Bad Request** - Dados inválidos ou incompletos
- **404 Not Found** - Produto não encontrado

## 🆚 Diferença entre PUT e PATCH

### PUT - Atualização Completa
- Substitui **todos** os dados do produto
- Exige **nome** e **preço** obrigatoriamente
- Uso: quando quer substituir o produto inteiro

### PATCH - Atualização Parcial
- Atualiza **apenas** os campos enviados
- Pode enviar só **nome** ou só **preço**
- Uso: quando quer mudar apenas um campo

## 📂 Estrutura do Projeto

```
aula_08_pi2_2025/
├── server.js                           # Código principal da API
├── package.json                        # Configurações e dependências
├── CRUD_Produtos.postman_collection.json # Testes Postman
├── .gitignore                          # Arquivos ignorados pelo Git
└── README.md                           # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **Node.js** v18+ - Ambiente de execução JavaScript
- **Express** v5.1.0 - Framework web minimalista
- **Postman** - Ferramenta para testes de API

## 📝 Observações Importantes

- Os dados são armazenados **em memória** (array)
- Ao **reiniciar o servidor**, todos os dados são perdidos
- IDs são **incrementados automaticamente** a partir de 1
- Validações básicas estão implementadas (campos obrigatórios e tipos)

## 🧪 Ordem Recomendada de Testes

1. POST - Cadastrar produtos
2. GET - Listar todos
3. GET - Buscar por ID
4. PUT - Atualizar completo
5. PATCH - Atualizar parcial
6. DELETE - Excluir produto
7. Testar erros 404 e 400

## 👨‍💻 Autor

Projeto desenvolvido para a disciplina de **Programação para Internet II**

---

**Data:** Outubro 2025  
**Versão:** 1.0.0  
**Licença:** ISC

## 📸 Prints dos Testes no Postman

### 1. POST - Cadastrar Produto
<img width="1059" height="777" alt="Captura de tela 2025-10-16 131048" src="https://github.com/user-attachments/assets/598dc29c-a138-4d7b-8a4d-1c6f1be2e3f7" />
<img width="1065" height="819" alt="Captura de tela 2025-10-16 131432" src="https://github.com/user-attachments/assets/e0a99255-0e6e-49d2-a3f4-30ef8f331ac4" />
<img width="1068" height="854" alt="Captura de tela 2025-10-16 131521" src="https://github.com/user-attachments/assets/148764b5-42c0-4cf3-8aea-50a737a77252" />

### 2. GET - Listar Todos os Produtos
<img width="1060" height="910" alt="Captura de tela 2025-10-16 131959" src="https://github.com/user-attachments/assets/5e03d9bb-968a-4179-9392-953a572078b3" />

### 3. GET - Buscar Produto por ID
<img width="1060" height="812" alt="Captura de tela 2025-10-16 132133" src="https://github.com/user-attachments/assets/4cc68343-76c4-444d-833f-11a044f8d3b3" />

### 4. PUT - Atualizar Todos os Dados
<img width="1065" height="831" alt="Captura de tela 2025-10-16 164657" src="https://github.com/user-attachments/assets/d61a668d-644d-4e7b-87d0-90f4bf223fa9" />

### 5. PATCH - Atualizar Parcialmente
<img width="1064" height="873" alt="Captura de tela 2025-10-16 165002" src="https://github.com/user-attachments/assets/7c9ec9c6-f9ec-4b2a-93a7-360ddebe4b4d" />

### 6. DELETE - Excluir Produto
<img width="1063" height="738" alt="Captura de tela 2025-10-16 212849" src="https://github.com/user-attachments/assets/2957f27c-7ed7-4d08-a040-c1c0e4e4918d" />

### 7. Erro 404 - Produto Não Encontrado
<img width="1060" height="760" alt="Captura de tela 2025-10-16 165806" src="https://github.com/user-attachments/assets/1037ae9b-f55c-4f1f-8827-11969215b97f" />

### 8. Erro 400 - Dados Inválidos
<img width="1069" height="817" alt="Captura de tela 2025-10-16 170146" src="https://github.com/user-attachments/assets/112a84a3-f483-438d-9fa6-1eafb0fd642a" />
