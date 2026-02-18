import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="navbar-left">
          <span className="app-logo">🍽️ DishPoll</span>
        </div>
        <div className="navbar-right">
          {currentUser && (
            <>
              <span className="user-label">Hi, {currentUser.username}</span>
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() => setShowConfirm(true)}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </header>

      {showConfirm && (
        <div className="dialog-overlay" onClick={() => setShowConfirm(false)}>
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <h3 className="dialog-title">Confirm Logout</h3>
            <p className="dialog-message">
              Are you sure you want to log out? Your current votes will be lost.
            </p>
            <div className="dialog-actions">
              <button
                className="btn btn-outline"
                type="button"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                type="button"
                onClick={() => {
                  setShowConfirm(false);
                  logout();
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
