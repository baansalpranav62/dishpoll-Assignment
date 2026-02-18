import { FormEvent, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export const LoginPage = () => {
  const { login, error, clearError } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    await login(username, password);
    setSubmitting(false);
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h1 className="auth-title">Welcome to DishPoll</h1>
        <p className="auth-subtitle">Login to rank your favorite dishes</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Username</span>
            <input
              className="field-input"
              type="text"
              value={username}
              onChange={(e) => {
                if (error) clearError();
                setUsername(e.target.value);
              }}
              placeholder="Enter username"
              autoComplete="username"
            />
          </label>
          <label className="field">
            <span className="field-label">Password</span>
            <input
              className="field-input"
              type="password"
              value={password}
              onChange={(e) => {
                if (error) clearError();
                setPassword(e.target.value);
              }}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button
            className="btn btn-primary btn-full"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="auth-hint">
          Try users like <strong>amar / amar123</strong> or{" "}
          <strong>akbar / akbar123</strong>.
        </p>
      </div>
    </div>
  );
};

