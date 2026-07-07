import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/apiConfig";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const iniciarSesion = async (e) => {
    //Evitar que se recargue la página al enviar el formulario
    e.preventDefault();

    setError("");

    if (!form.username.trim() || !form.password.trim()) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    setLoading(true);

    try {
      // Enviar la solicitud de inicio de sesión al backend
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Credenciales incorrectas.");
      }

      //Guardar el token y el nombre de usuario en el almacenamiento local
      localStorage.setItem("token", data.token);

      if (data.username) {
        localStorage.setItem("username", data.username);
      }

      navigate("/perfil");
    } catch (err) {
      setError(err.message || "No fue posible conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={iniciarSesion}>
        <h2>Iniciar Sesión</h2>

        <input
          type="text"
          name="username"
          placeholder="Usuario"
          value={form.username}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </button>

        {error && <p className="error">{error}</p>}

        <p>¿No tienes cuenta?</p>

        <Link to="/registrar">
          Registrarse
        </Link>
      </form>
    </div>
  );
}

export default Login;