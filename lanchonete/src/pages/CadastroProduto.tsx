import React, { useState, useEffect } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";
import type { User } from "../hooks/useAuth";
import './CadastroProduto.css'

interface CadastroProdutoProps {
  user: User | null;
}

const CadastroProduto: React.FC<CadastroProdutoProps> = ({ user }) => {
  const [nomeProduto, setNomeProduto] = useState("");
  const [preco, setPreco] = useState<number | "">("");
  const [descricaoProduto, setDescricaoProduto] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("CadastroProduto - Usuário:", user);
    console.log("CadastroProduto - Tipo:", user?.tipoUsuario);
    console.log("CadastroProduto - Nome Tipo:", user?.tipoUsuario?.nomeTipoUsuario);
    console.log("CadastroProduto - É Admin?", user?.tipoUsuario?.nomeTipoUsuario === "Admin");
    
    if (!user) {
      console.log("Usuário não logado, redirecionando...");
      navigate("/login");
    }
  }, [user, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("Cadastrando produto...");
      await api.post("/produto", {
        nomeProduto,
        preco: Number(preco),
        descricaoProduto,
        imgUrl,
      });
      alert("Produto cadastrado com sucesso!");
      navigate("/produtos");
    } catch (error: any) {
      console.error("Erro ao cadastrar produto:", error);
      alert(error.response?.data?.message || "Erro ao cadastrar produto");
    } finally {
      setLoading(false);
    }
  };

  if (!user || user?.tipoUsuario?.nomeTipoUsuario !== "Admin") {
    return (
      <div className="cadastro-produto-page">
        <div className="form-container">
          <h1>Acesso Negado</h1>
          <p>Somente administradores podem cadastrar produtos.</p>
          <button onClick={() => navigate("/produtos")}>
            Voltar para Produtos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cadastro-produto-page">
      <form onSubmit={submit} className="form-container">
        <div className="top-part-produto">
          <h1>Cadastro de Produto</h1>
        </div>

        <input
          type="text"
          value={nomeProduto}
          onChange={(e) => setNomeProduto(e.target.value)}
          placeholder="Nome do produto"
          required
        />

        <input
          type="number"
          value={preco}
          onChange={(e) =>
            setPreco(e.target.value === "" ? "" : Number(e.target.value))
          }
          placeholder="Preço"
          step="0.01"
          required
        />

        <textarea
          value={descricaoProduto}
          onChange={(e) => setDescricaoProduto(e.target.value)}
          placeholder="Descrição do produto"
          required
        />

        <input
          type="url"
          value={imgUrl}
          onChange={(e) => setImgUrl(e.target.value)}
          placeholder="URL da imagem"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Salvar"}
        </button>

        <button 
          type="button" 
          onClick={() => navigate("/produtos")}
          style={{ backgroundColor: "#6c757d" }}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default CadastroProduto;