const express = require("express");

const router = express.Router();

router.post("/calcular", (req, res) => {
  const { custoProduto, despesas, lucroDesejado } = req.body;

  if (
    custoProduto === undefined ||
    despesas === undefined ||
    lucroDesejado === undefined
  ) {
    return res.status(400).json({
      erro: "Informe custoProduto, despesas e lucroDesejado.",
    });
  }

  const custo = Number(custoProduto);
  const percentualDespesas = Number(despesas);
  const percentualLucro = Number(lucroDesejado);

  if (
    custo <= 0 ||
    percentualDespesas < 0 ||
    percentualLucro < 0 ||
    percentualDespesas + percentualLucro >= 100
  ) {
    return res.status(400).json({
      erro: "Valores inválidos. A soma das despesas e do lucro deve ser menor que 100%.",
    });
  }

  const markup = 100 / (100 - percentualDespesas - percentualLucro);
  const precoVenda = custo * markup;
  const valorDespesas = precoVenda * (percentualDespesas / 100);
  const valorLucro = precoVenda * (percentualLucro / 100);

  return res.json({
    custoProduto: custo,
    despesas: percentualDespesas,
    lucroDesejado: percentualLucro,
    markup: Number(markup.toFixed(2)),
    precoVenda: Number(precoVenda.toFixed(2)),
    valorDespesas: Number(valorDespesas.toFixed(2)),
    valorLucro: Number(valorLucro.toFixed(2)),
  });
});

module.exports = router;