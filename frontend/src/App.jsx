import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import IntroScreen from "./components/IntroScreen";

import Home from "./pages/Home";
import Events from "./pages/Events";
import Producers from "./pages/Producers";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import useAuth from "./hooks/useAuth";

import Calendar from "./pages/Calendar";

function App() {

  const [showIntro, setShowIntro] =
    useState(true);

  const {
    user,
    setUser,
    isAuthenticated,
    setIsAuthenticated,
    handleLogout,
  } = useAuth();

  return (
    <BrowserRouter>

      {showIntro && (
        <IntroScreen
          onFinish={() =>
            setShowIntro(false)
          }
        />
      )}

      <div
        style={{
          opacity:
            showIntro ? 0 : 1,

          transition:
            "opacity 2s ease",
        }}
      >

        <Routes>

          <Route
            path="/"
            element={
              <Home
                user={user}
                isAuthenticated={
                  isAuthenticated
                }
                handleLogout={
                  handleLogout
                }
              />
            }
          />

          <Route
            path="/events"
            element={
              <Events
                user={user}
                isAuthenticated={
                  isAuthenticated
                }
                handleLogout={
                  handleLogout
                }
              />
            }
          />

          <Route
            path="/calendar"
            element={
              <Calendar
                user={user}
                isAuthenticated={isAuthenticated}
                handleLogout={handleLogout}
              />
            }
          />

          <Route
            path="/producers"
            element={
              user?.isAdmin ? (
                <Producers />
              ) : (
                <Home
                  user={user}
                  isAuthenticated={
                    isAuthenticated
                  }
                  handleLogout={
                    handleLogout
                  }
                />
              )
            }
          />

          <Route
            path="/login"
            element={
              <Login
                setUser={setUser}
                setIsAuthenticated={
                  setIsAuthenticated
                }
              />
            }
          />

          <Route
          path="/signup"
          element={
            <Signup
              setUser={setUser}
              setIsAuthenticated={setIsAuthenticated}
            />
          }
        />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;