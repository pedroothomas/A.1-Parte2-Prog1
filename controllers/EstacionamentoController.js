import Estacionamento from "../models/Estacionamento.js";
import Categoria from "../models/Categoria.js";

async function listar(req,res){
    const dados = await Estacionamento.findAll();
    return res.json(dados);
}

async function selecionar(req,res){
    const dados = await Estacionamento.findByPk(req.params.idestacionamento);
    return res.json(dados);
}

async function excluir(req,res){
    await Estacionamento.destroy({
        where:{idestacionamento:req.params.idestacionamento}
    });
    return res.json({msg:"Excluído"});
}

async function inserir(req,res){

    const categoria = await Categoria.findByPk(req.body.idcategoria);

    if(!categoria){
        return res.status(400).json({erro:"Categoria não encontrada"});
    }

    const entrada = new Date(req.body.entrada);
    const saida = new Date(req.body.saida);

    const horas = (saida - entrada) / 1000 / 60 / 60;
    const total = horas * categoria.valorhora;

    const dados = await Estacionamento.create({
        placa:req.body.placa,
        condutor:req.body.condutor,
        entrada:req.body.entrada,
        saida:req.body.saida,
        tempohoras:horas,
        valortotal:total,
        idcategoria:req.body.idcategoria
    });

    return res.json(dados);
}

async function alterar(req,res){

    const categoria = await Categoria.findByPk(req.body.idcategoria);

    if(!categoria){
        return res.status(400).json({erro:"Categoria não encontrada"});
    }

    const entrada = new Date(req.body.entrada);
    const saida = new Date(req.body.saida);

    const horas = (saida - entrada) / 1000 / 60 / 60;
    const total = horas * categoria.valorhora;

    await Estacionamento.update({
        placa:req.body.placa,
        condutor:req.body.condutor,
        entrada:req.body.entrada,
        saida:req.body.saida,
        tempohoras:horas,
        valortotal:total,
        idcategoria:req.body.idcategoria
    },{
        where:{idestacionamento:req.params.idestacionamento}
    });

    return res.json({msg:"Atualizado"});
}

export default {listar,selecionar,excluir,inserir,alterar};