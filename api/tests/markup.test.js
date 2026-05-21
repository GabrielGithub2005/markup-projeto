const request = require("supertest");
const app = require("../src/server");

describe("Testes da API de MarkUp", () => {
  test("Deve calcular corretamente o preço de venda", async () => {
    const resposta = await request(app)
      .post("/api/markup/calcular")
      .send({
        custoProduto: 50,
        despesas: 20,
        lucroDesejado: 30,
      });

    expect(resposta.statusCode).toBe(200);
    expect(resposta.body.markup).toBe(2);
    expect(resposta.body.precoVenda).toBe(100);
    expect(resposta.body.valorDespesas).toBe(20);
    expect(resposta.body.valorLucro).toBe(30);
  });

  test("Deve retornar erro quando os dados forem inválidos", async () => {
    const resposta = await request(app)
      .post("/api/markup/calcular")
      .send({
        custoProduto: 50,
        despesas: 70,
        lucroDesejado: 40,
      });

    expect(resposta.statusCode).toBe(400);
    expect(resposta.body.erro).toBeDefined();
  });

  test("Deve retornar erro quando faltar algum campo", async () => {
    const resposta = await request(app)
      .post("/api/markup/calcular")
      .send({
        custoProduto: 50,
        despesas: 20,
      });

    expect(resposta.statusCode).toBe(400);
    expect(resposta.body.erro).toBeDefined();
  });
});