import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/auth.service";

const inputStyle = "w-full border border-slate-300 rounded-lg px-3 py-2";

function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const data = await loginUser(form);
      localStorage.setItem("token", data.token);
   navigate("/dashboard");
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white p-8 rounded-xl shadow space-y-4">
        <h1 className="text-2xl font-bold text-blue-600">Log in to SmartLife</h1>
        <input className={inputStyle} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className={inputStyle} name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button className="w-full bg-blue-600 text-white rounded-lg py-2">Log in</button>
        {message && <p className="text-center text-slate-700">{message}</p>}
        <p className="text-center text-sm">
          New here? <Link to="/register" className="text-blue-600 underline">Create an account</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;