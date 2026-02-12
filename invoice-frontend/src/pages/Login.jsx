import { useState } from "react";
import { useNavigate } from "react-router-dom";

const APP_PASSWORD = import.meta.env.VITE_APP_PASSWORD;

function Login() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (password === APP_PASSWORD) {
      localStorage.setItem("auth", "true");
      navigate("/dashboard");
    } else {
      alert("Şifre yanlış!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 px-4">

      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-sm"
      >

        <div className="flex justify-center mb-4">
          <img
            src="https://res.cloudinary.com/diyibvvua/image/upload/v1770716217/ChatGPT_Image_10_%C5%9Eub_2026_11_15_42_cqpnnt.png"
            alt="Logo"
            className="h-16 object-contain"
          />
        </div>

        <h1 className="text-3xl font-bold text-gray-800">
            FATURAPANEL<span className="text-teal-600">Alizone</span>
          </h1>

        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4 focus:ring-2 focus:ring-teal-500 outline-none"
        />

        <button
          type="submit"
          className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition"
        >
          Giriş Yap
        </button>

      </form>
    </div>
  );
}

export default Login;