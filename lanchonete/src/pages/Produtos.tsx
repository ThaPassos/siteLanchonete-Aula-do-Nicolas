import React, { useEffect, useState } from "react";
import ProdutoCard from "./components/ProdutoCard";
import { api } from "../api";
import type { User } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import './Produtos.css'

interface ProdutosProps {
    user: User | null;
}

interface Produto {
    id: number;
    nomeProduto: string;
    preco: number;
    descricaoProduto: string;
    imgUrl: string;
}

const Produtos: React.FC<ProdutosProps> = ({ user }) => {
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProdutos = async () => {
            try {
                console.log("Buscando produtos...");
                const res = await api.get("/produto");
                console.log("Produtos recebidos:", res.data);
                setProdutos(res.data);
                setError(null);
            } catch (err: any) {
                console.error("Erro ao buscar produtos:", err);
                setError(err.response?.data?.message || "Erro ao carregar produtos");
            } finally {
                setLoading(false);
            }
        };

        fetchProdutos();
    }, []);

    if (loading) {
        return (
            <div className="produtos-container">
                <h1>Carregando produtos...</h1>
            </div>
        );
    }

    if (error) {
        return (
            <div className="produtos-container">
                <h1>Produtos</h1>
                <p style={{ color: 'red' }}>{error}</p>
                <button onClick={() => navigate("/")}>Voltar</button>
            </div>
        );
    }

    return (
        <div className="produtos-container">
            <h1>Produtos</h1>

            <button onClick={() => navigate("/")}>
                Voltar
            </button>

            {user?.tipoUsuario?.nomeTipoUsuario === "Admin" && (
                <Link to="/produtos/cadastro">
                    <button>Cadastrar produto</button>
                </Link>
            )}

            <div className="produtos-list">
                {produtos.length === 0 ? (
                    <p>Nenhum produto cadastrado.</p>
                ) : (
                    produtos.map((p) => <ProdutoCard key={p.id} produto={p} />)
                )}
            </div>
        </div>
    );
}

export default Produtos;