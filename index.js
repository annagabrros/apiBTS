import integrantes from "./dados/dados.js";
import express from 'express';

const app = express();

app.get('/bts', (req, res) => {
    res.json(integrantes)
});

app.get('/bts/:idbts', (req, res) => {
    const idBTS = parseInt(req.params.idbts);
    let mensagemErro = '';
    let bangtan;
    if (!(isNaN(idBTS))) {
        bangtan = integrantes.find(u => u.id === idBTS);
        if (!bangtan) {
            mensagemErro = 'Integrante não encontrado';
        }
    } else {
        mensagemErro = 'Requisição inválida';
    }

    if (bangtan) {
        res.json(bangtan);
    } else {
        res.status(404).json({"erro": mensagemErro });
    }
});

app.listen(8080, () => {
    let data = new Date()
    console.log('Sevidor iniciado na porta 8080' + data);
})