import { useState, useEffect } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import "../styles/auth.css";

function Signup() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

  const [message, setMessage] =
    useState("");

  const [passwordsMatch, setPasswordsMatch] =
    useState(null);

  const [passwordLengthValid, setPasswordLengthValid] =
    useState(true);

  useEffect(() => {

    if (
      formData.confirmPassword.length > 0
    ) {

      setPasswordsMatch(
        formData.password ===
        formData.confirmPassword
      );

    } else {

      setPasswordsMatch(null);
    }

    if (
      formData.password.length > 0
    ) {

      setPasswordLengthValid(
        formData.password.length >= 7
      );
    }

  }, [
    formData.password,
    formData.confirmPassword,
  ]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !passwordsMatch ||
      !passwordLengthValid
    ) {
      return;
    }

    try {

      await axios.post(
        "http://localhost:4000/api/register",
        formData
      );

      navigate("/login");

    } catch (error) {

      setMessage(
        "❌ Error al registrarse"
      );
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-box">

        <h1>
          Crear Cuenta
        </h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="firstName"
            placeholder="Nombre"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="lastName"
            placeholder="Apellido"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Repetir Contraseña"
            onChange={handleChange}
            required
          />

          {passwordsMatch === true && (
            <div className="password-match success-msg">
              ✅ Las contraseñas coinciden
            </div>
          )}

          {passwordsMatch === false && (
            <div className="password-match error-msg">
              ❌ Las contraseñas no coinciden
            </div>
          )}

          {formData.password.length > 0 &&
            !passwordLengthValid && (
              <div className="password-match error-msg">
                ❌ La contraseña debe tener mínimo 7 caracteres
              </div>
          )}

          <button type="submit">
            Registrarse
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

export default Signup;