import "../styles/navbar.css";

import logo from "../assets/logo.jpg";

import {
  Link,
  useNavigate,
} from "react-router-dom";

function Navbar({
  user,
  isAuthenticated,
  handleLogout,
}) {

  const navigate = useNavigate();

  const logout = () => {

    handleLogout();

    navigate("/");
  };

  return (
    <nav className="navbar">

      <div className="navbar-left">

        <Link to="/">

          <div className="navbar-logo">

            <img
              src={logo}
              alt="logo"
            />

          </div>

        </Link>

        {isAuthenticated && user && (
          <div className="navbar-greeting">
            Hola {user.firstName} 👋
          </div>
        )}

      </div>

      <ul className="navbar-links">

        <li>
          <Link to="/events">
            Eventos
          </Link>
        </li>

        <li>
          <Link to="/calendar">
            Calendario
            </Link>
        </li>

        <li>
          <a href="#">
            Fiestas
          </a>
        </li>

        <li>
          <a href="#">
            Contacto
          </a>
        </li>

      </ul>

      <div
        style={{
          display: "flex",
          gap: "15px",
          alignItems: "center",
        }}
      >

        {!isAuthenticated && (
          <>

            <Link to="/login">

              <button className="navbar-btn">
                Login
              </button>

            </Link>

            <Link to="/signup">

              <button className="navbar-btn">
                Registro
              </button>

            </Link>

          </>
        )}

        {isAuthenticated && (
          <>

            {user?.isAdmin && (
              <Link to="/producers">

                <button className="navbar-btn">
                  Crear Evento
                </button>

              </Link>
            )}

            <button
              className="navbar-btn"
              onClick={logout}
            >
              Cerrar Sesión
            </button>

          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;