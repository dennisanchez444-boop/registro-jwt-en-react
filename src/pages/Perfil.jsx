import { useNavigate } from "react-router-dom";

function Perfil() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="perfil-container">
      <h1>Bienvenido</h1>

      <h2>{username}</h2>

      <button onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Perfil;