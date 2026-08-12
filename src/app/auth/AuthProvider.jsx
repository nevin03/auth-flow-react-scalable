import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  login as loginApi,
  getCurrentUser,
  logout as logoutApi,
} from "./auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user;

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      // With HttpOnly cookies, we can't check for token existence on the frontend.
      // We simply try to fetch the profile. If the browser sends a valid cookie, it works.
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    // The backend responds with a Set-Cookie header for our tokens.
    await loginApi({ username, password });

    // Now we fetch the user since we're authenticated
    const currentUser = await getCurrentUser();
    setUser(currentUser);

    return currentUser;
  };

  const logout = async () => {
    try {
      // Backend responds with a Set-Cookie header that clears the tokens
      await logoutApi();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};