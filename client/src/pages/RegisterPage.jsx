import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout, { inputStyle, buttonStyle } from "../components/AuthLayout";
import { registerUser } from "../services/auth.service";

const empty = { name: "", email: "", password: "" };

function RegisterPage() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await registerUser(form);
      setMessage("Account created! You can log in now.");
      setForm(empty);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Start tracking your important dates">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className={inputStyle} name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input className={inputStyle} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className={inputStyle} name="password" type="password" placeholder="Password (min 6 characters)" value={form.password} onChange={handleChange} minLength={6} required />
        <button disabled={loading} className={buttonStyle}>{loading ? "Creating..." : "Register"}</button>
        {message && <p className="text-center text-slate-700">{message}</p>}
        <p className="text-center text-sm text-slate-600">
          Already registered? <Link to="/login" className="font-semibold text-blue-600">Log in</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default RegisterPage;