import './App.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';

function Main() {
  const { token } = useAuth();

  // logged out
  if (!token) {
    return (
      <div className="auth-wrapper">
        <Login />
      </div>
    );
  }

  return Dashboard();
}

function App() {
  return (
    <AuthProvider>
      <main className="container">
        <Main />
      </main>
    </AuthProvider>
  );
}

export default App;
