import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/auth.service";

function DashboardPage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return <p className="p-8">Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-blue-600">Welcome, {user.name}</h1>
      <p className="mt-2 text-slate-700">{user.email}</p>
      <button onClick={handleLogout} className="mt-6 bg-blue-600 text-white rounded-lg px-4 py-2">
        Log out
      </button>
    </div>
  );
}

export default DashboardPage;