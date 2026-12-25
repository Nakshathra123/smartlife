import { Link } from "react-router-dom";
import { useState } from "react";

import { registerUser } from "../services/auth.service";

const inputStyle = "w-full border border-slate-300 rounded-lg px-3 py-2";

function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await registerUser(form);
      setMessage("Account created successfully!");
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white p-8 rounded-xl shadow space-y-4">
        <h1 className="text-2xl font-bold text-blue-600">Create your SmartLife account</h1>
        <input className={inputStyle} name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input className={inputStyle} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className={inputStyle} name="password" type="password" placeholder="Password (min 6 characters)" value={form.password} onChange={handleChange} minLength={6} required />
        <button disabled={loading} className="w-full bg-blue-600 text-white rounded-lg py-2">
          {loading ? "Creating..." : "Register"}
        </button>
        {message && <p className="text-center text-slate-700">{message}</p>}


                <p className="text-center text-sm">
          Already registered? <Link to="/login" className="text-blue-600 underline">Log in</Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;