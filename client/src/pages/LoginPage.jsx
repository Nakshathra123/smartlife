import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout, { inputStyle, buttonStyle } from "../components/AuthLayout";
import { loginUser } from "../services/auth.service";

function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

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
    <AuthLayout title="Welcome back" subtitle="Log in to see your reminders">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className={inputStyle} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className={inputStyle} name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button className={buttonStyle}>Log in</button>
        {message && <p className="text-center text-red-600">{message}</p>}
        <p className="text-center text-sm text-slate-600">
          New here? <Link to="/register" className="font-semibold text-blue-600">Create an account</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;