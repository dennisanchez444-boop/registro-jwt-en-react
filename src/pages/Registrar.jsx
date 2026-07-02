import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/apiConfig";

function Registrar() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    rol: "USER"
  });

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const registrar = async (e) => {

    e.preventDefault();

    setMensaje("");
    setError("");

    try {

      const response = await fetch(`${API_BASE_URL}/auth/registrar`, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(form)

      });

      const data = await response.json();

      if (response.status === 201) {

        setMensaje("Usuario registrado correctamente");

        setTimeout(() => {
          navigate("/login");
        }, 2000);

      } else {

        setError(data.message);

      }

    } catch {

      setError("No fue posible conectar con el servidor.");

    }

  };

  return (

    <div className="register-container">

      <form className="register-form" onSubmit={registrar}>

        <h2>Registro</h2>

        <input
          name="username"
          placeholder="Usuario"
          value={form.username}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={handleChange}
        />

        <select
          name="rol"
          value={form.rol}
          onChange={handleChange}
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button>
          Registrarse
        </button>

        {mensaje && <p className="success">{mensaje}</p>}

        {error && <p className="error">{error}</p>}

      </form>

    </div>

  );

}

export default Registrar;