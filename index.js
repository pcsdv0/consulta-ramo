// Atualizacao da equipe - TESTE 1
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Sistema Consulta Ramo - API rodando em Produção (Versão 1.0)');
});

app.listen(port, () => console.log(`Consulta Ramo rodando na porta ${port}`));
