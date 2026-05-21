import { useState } from "react";
import "./App.css";

function App() {
  const [tela, setTela] = useState("splash");
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const [custoProduto, setCustoProduto] = useState("");
  const [despesas, setDespesas] = useState("");
  const [lucroDesejado, setLucroDesejado] = useState("");
  const [resultado, setResultado] = useState(null);

  function entrarSistema() {
    setTela("login");
    setErro("");
  }

  function fazerLogin() {
    if (usuario === "admin" && senha === "123456") {
      setTela("app");
      setErro("");
    } else {
      setErro("Usuário ou senha inválidos.");
    }
  }

  async function calcularMarkup() {
    setErro("");
    setResultado(null);

    try {
      const resposta = await fetch("http://localhost:3001/api/markup/calcular", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          custoProduto,
          despesas,
          lucroDesejado
        })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.erro);
        return;
      }

      setResultado(dados);
    } catch {
      setErro("Erro ao conectar com a API. Verifique se o servidor está rodando.");
    }
  }

  function limparCampos() {
    setCustoProduto("");
    setDespesas("");
    setLucroDesejado("");
    setResultado(null);
    setErro("");
  }

  function sair() {
    setUsuario("");
    setSenha("");
    setResultado(null);
    setErro("");
    setTela("login");
  }

  if (tela === "splash") {
    return (
      <div className="container">
        <div className="card center">
          <h1>Calculadora de MarkUp</h1>
          <p>Sistema para cálculo do preço de venda de produtos.</p>
          <button onClick={entrarSistema}>Entrar</button>
        </div>
      </div>
    );
  }

  if (tela === "login") {
    return (
      <div className="container">
        <div className="card">
          <h1>Login</h1>

          <label>Usuário</label>
          <input
            type="text"
            placeholder="Digite o usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="Digite a senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          {erro && <p className="erro">{erro}</p>}

          <button onClick={fazerLogin}>Acessar</button>

          <p className="info-login">Usuário: admin | Senha: 123456</p>
        </div>
      </div>
    );
  }

if (tela === "sobre") {
  return (
    <div className="container">
      <div className="card">
        <h1>Sobre o Projeto</h1>

        <p>
          Este projeto foi desenvolvido para calcular o MarkUp e o preço de
          venda de um produto com base no custo, despesas e lucro desejado.
        </p>

        <h2>Equipe</h2>
        <p>Aluno 1: Gabriel Branco de Medeiros</p>


        <img
          className="foto-equipe"
          src="/equipe.jpg"
          alt="Foto da equipe"
        />

        <button onClick={() => setTela("app")}>Voltar</button>
      </div>
    </div>
  );
}

  if (tela === "help") {
    return (
      <div className="container">
        <div className="card">
          <h1>Help</h1>

          <p>
            Para utilizar o sistema, informe o custo do produto, o percentual
            de despesas e o percentual de lucro desejado.
          </p>

          <p>
            O sistema calculará automaticamente o índice de MarkUp e o preço de
            venda recomendado.
          </p>

          <p>A soma das despesas e do lucro deve ser menor que 100%.</p>

          <button onClick={() => setTela("app")}>Voltar</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div className="menu">
          <button onClick={() => setTela("app")}>App</button>
          <button onClick={() => setTela("sobre")}>Sobre</button>
          <button onClick={() => setTela("help")}>Help</button>
          <button onClick={sair}>Sair</button>
        </div>

        <h1>Cálculo de MarkUp</h1>

        <p className="descricao">
          Calcule o preço de venda considerando custo, despesas e lucro desejado.
        </p>

        <label>Custo do produto</label>
        <input
          type="number"
          placeholder="Ex: 50"
          value={custoProduto}
          onChange={(e) => setCustoProduto(e.target.value)}
        />

        <label>Despesas em %</label>
        <input
          type="number"
          placeholder="Ex: 20"
          value={despesas}
          onChange={(e) => setDespesas(e.target.value)}
        />

        <label>Lucro desejado em %</label>
        <input
          type="number"
          placeholder="Ex: 30"
          value={lucroDesejado}
          onChange={(e) => setLucroDesejado(e.target.value)}
        />

        <div className="botoes">
          <button onClick={calcularMarkup}>Calcular</button>
          <button className="limpar" onClick={limparCampos}>Limpar</button>
        </div>

        {erro && <p className="erro">{erro}</p>}

        {resultado && (
          <div className="resultado">
            <h2>Resultado</h2>
            <p>
              <strong>Custo do produto:</strong> R${" "}
              {resultado.custoProduto.toFixed(2)}
            </p>
            <p>
              <strong>Despesas:</strong> {resultado.despesas}%
            </p>
            <p>
              <strong>Lucro desejado:</strong> {resultado.lucroDesejado}%
            </p>
            <p>
              <strong>Índice de MarkUp:</strong> {resultado.markup}
            </p>
            <p>
              <strong>Preço de venda:</strong> R${" "}
              {resultado.precoVenda.toFixed(2)}
            </p>
            <p>
              <strong>Valor das despesas:</strong> R${" "}
              {resultado.valorDespesas.toFixed(2)}
            </p>
            <p>
              <strong>Valor do lucro:</strong> R${" "}
              {resultado.valorLucro.toFixed(2)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;