import { useEffect, useState } from "react";

function useAuth() {

  const [user, setUser] = useState(null);

  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {

      const parsedUser =
        JSON.parse(storedUser);

      setUser(parsedUser);

      setIsAuthenticated(true);
    }

  }, []);

  const handleLogout = () => {

    localStorage.removeItem("user");

    setUser(null);

    setIsAuthenticated(false);
  };

  return {
    user,
    setUser,
    isAuthenticated,
    setIsAuthenticated,
    handleLogout,
  };
}

export default useAuth;