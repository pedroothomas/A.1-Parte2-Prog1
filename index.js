import express from "express";
import banco from "./Banco.js";

import categoria from "./controllers/CategoriaController.js";
import estacionamento from "./controllers/EstacionamentoController.js";

import "./models/Categoria.js";
import "./models/Estacionamento.js";

try {
  await banco.authenticate();
  console.log("A conexão com o banco de dados foi estabelecida com sucesso.");

  await banco.sync(); 

} catch (error) {
  console.error("Erro ao conectar:", error);
}

const api = express();
api.use(express.json());

api.get('/categoria', categoria.listar);
api.get('/categoria/:idcategoria', categoria.selecionar);
api.delete('/categoria/:idcategoria', categoria.excluir);
api.post('/categoria', categoria.inserir);
api.put('/categoria/:idcategoria', categoria.alterar);

api.get('/estacionamento', estacionamento.listar);
api.get('/estacionamento/:idestacionamento', estacionamento.selecionar);
api.delete('/estacionamento/:idestacionamento', estacionamento.excluir);
api.post('/estacionamento', estacionamento.inserir);
api.put('/estacionamento/:idestacionamento', estacionamento.alterar);

api.listen(3000, () => {
   console.log("Api rodando na porta 3000...");
});