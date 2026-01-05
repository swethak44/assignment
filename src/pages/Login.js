import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
        <div className="login-card">
        <h2>Employee Management</h2>
        <p>Sign in to access your dashboard</p>
        <button onClick={handleLogin}>Login</button>
        </div>
    </div>
  );
}
