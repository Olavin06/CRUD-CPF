// server.js
const express = require('express');
const path = require('path');
const jsonServer = require('json-server');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Rota para abrir as páginas diretamente
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'get', 'index.html')));
app.get('/post', (req, res) => res.sendFile(path.join(__dirname, 'public', 'post', 'index.html')));
app.get('/get', (req, res) => res.sendFile(path.join(__dirname, 'public', 'get', 'index.html')));
app.get('/put', (req, res) => res.sendFile(path.join(__dirname, 'public', 'put', 'index.html')));
app.get('/delete', (req, res) => res.sendFile(path.join(__dirname, 'public', 'delete', 'index.html')));

// json-server como middleware na rota /api
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();
app.use('/api', middlewares, jsonServer.bodyParser);

// Se quiser adicionar lógicas custom (opcional)
// Ex: buscar por cpf com formatação (apenas exemplo)
// app.get('/api/records/search/:cpf', (req, res) => { ... });

app.use('/api', router);

app.listen(PORT, () => {
  console.log(`Server rodando na porta ${PORT}`);
});