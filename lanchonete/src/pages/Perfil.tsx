import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import './Perfil.css'

const Perfil = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Perfil - Usuário:", user);
    if (!user) {
      console.log("Redirecionando para login...");
      navigate("/login");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  
  if (!user) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="perfil-page">
      <div className="perfil-container">
        <div className="top-part-perfil">
          <h1>Perfil do Usuário</h1>
        </div>

        <div className="perfil-info">
          <p>
            <strong>Nome: </strong> {user.nomeUsuario}
          </p>

          <p>
            <strong>Email: </strong> {user.email}
          </p>
          
          <p>
            <strong>Tipo: </strong> {user.tipoUsuario?.nomeTipoUsuario || "Usuario"}
          </p>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Perfil;