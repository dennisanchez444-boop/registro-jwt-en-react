import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">
      <form className="login-form">
        <h2>Iniciar Sesión</h2>

        <input
          type="text"
          placeholder="Usuario"
        />

        <input
          type="password"
          placeholder="Contraseña"
        />

        <button>Ingresar</button>

        <p>
          ¿No tienes cuenta?
        </p>

        <Link to="/registrar">
          Registrarse
        </Link>
      </form>
    </div>
  );
}

export default Login;