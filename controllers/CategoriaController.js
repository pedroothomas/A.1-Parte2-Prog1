import Categoria from "../models/Categoria.js";

async function listar(req,res){
    const dados = await Categoria.findAll();
    return res.json(dados);
}

async function selecionar(req,res){
    const dados = await Categoria.findByPk(req.params.idcategoria);
    return res.json(dados);
}

async function excluir(req,res){
    await Categoria.destroy({
        where:{idcategoria:req.params.idcategoria}
    });
    return res.json({msg:"Excluído"});
}

async function inserir(req,res){
    const dados = await Categoria.create({
        nome:req.body.nome,
        valorhora:req.body.valorhora
    });
    return res.json(dados);
}

async function alterar(req,res){
    await Categoria.update({
        nome:req.body.nome,
        valorhora:req.body.valorhora
    },{
        where:{idcategoria:req.params.idcategoria}
    });
    return res.json({msg:"Atualizado"});
}

export default {listar,selecionar,excluir,inserir,alterar};