import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { PollProvider } from "./contexts/PollContext";
import { LoginPage } from "./pages/LoginPage";
import { MainLayout } from "./layouts/MainLayout";

const AppInner = () => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <LoginPage />;
  }

  return <MainLayout />;
};

export const App = () => (
  <AuthProvider>
    <PollProvider>
      <AppInner />
    </PollProvider>
  </AuthProvider>
);

