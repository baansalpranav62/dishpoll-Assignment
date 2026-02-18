import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  ReactNode
} from "react";
import type { User } from "../types/user";
import { getAllUsers } from "../services/usersData";

interface AuthContextValue {
  currentUser: Pick<User, "id" | "username"> | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] =
    useState<Pick<User, "id" | "username"> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (username: string, password: string) => {
    const users = await getAllUsers();
    const found = users.find(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase().trim() &&
        u.password === password
    );

    if (!found) {
      setError("Invalid username or password.");
      return;
    }

    setCurrentUser({ id: found.id, username: found.username });
    setError(null);
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo(
    () => ({
      currentUser,
      login,
      logout,
      error,
      clearError
    }),
    [currentUser, login, logout, error, clearError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};

