import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import "../styles/auth.css";

function Login({
  setUser,
  setIsAuthenticated,
}) {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [message, setMessage] =
    useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response =
        await axios.post(
          "http://localhost:4000/api/login",
          {
            email,
            password,
          }
        );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setUser(response.data.user);

      setIsAuthenticated(true);

      navigate("/");

    } catch (error) {

      setMessage(
        "Email o contraseña incorrectos"
      );
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-box">

        <h1>
          Iniciar Sesión
        </h1>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            Ingresar
          </button>

        </form>

        {message && (
          <p className="auth-error">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}

export default Login;