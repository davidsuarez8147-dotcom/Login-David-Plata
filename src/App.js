import { useState } from "react";
import { login, register, confirmUser } from "./services/cognito";
 
function App() {
  const [view, setView] = useState("login"); // login | register | confirm
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
 
  const handleRegister = async () => {
    try {
      await register(email, password);
      alert("Código enviado al correo 📩");
      setView("confirm");
    } catch (err) {
      alert(err.message);
    }
  };
 
  const handleConfirm = async () => {
    try {
      await confirmUser(email, code);
      alert("Usuario confirmado 😎");
      setView("login");
    } catch (err) {
      alert(err.message);
    }
  };
 
  const handleLogin = async () => {
    try {
      await login(email, password);
      alert("Login exitoso 🔥");
    } catch (err) {
      alert(err.message);
    }
  };
 
  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
       
        {/* LOGIN */}
        {view === "login" && (
          <>
            <h2 className="text-center">Iniciar Sesión</h2>
 
            <input
              className="form-control mt-3"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
 
            <input
              type="password"
              className="form-control mt-3"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
 
            <button
              className="btn btn-primary w-100 mt-3"
              onClick={handleLogin}
            >
              Iniciar sesión
            </button>
 
            <button
              className="btn btn-link mt-2"
              onClick={() => setView("register")}
            >
              ¿No tienes cuenta? Regístrate
            </button>
          </>
        )}
 
        {/* REGISTER */}
        {view === "register" && (
          <>
            <h2 className="text-center">Registro</h2>
 
            <input
              className="form-control mt-3"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
 
            <input
              type="password"
              className="form-control mt-3"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
 
            <button
              className="btn btn-success w-100 mt-3"
              onClick={handleRegister}
            >
              Registrarme
            </button>
 
            <button
              className="btn btn-link mt-2"
              onClick={() => setView("login")}
            >
              Volver al login
            </button>
          </>
        )}
 
        {/* CONFIRM */}
        {view === "confirm" && (
          <>
            <h2 className="text-center">Confirmar Cuenta</h2>
 
            <input
              className="form-control mt-3"
              placeholder="Código de verificación"
              onChange={(e) => setCode(e.target.value)}
            />
 
            <button
              className="btn btn-warning w-100 mt-3"
              onClick={handleConfirm}
            >
              Confirmar
            </button>
          </>
        )}
 
      </div>
    </div>
  );
}
 
export default App;