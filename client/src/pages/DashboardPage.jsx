import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import ItemList from "../components/ItemList";
import { getCurrentUser } from "../services/auth.service";
import { createItem, deleteItem, getItems } from "../services/item.service";

function DashboardPage() {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadItems = () =>
    getItems()
      .then((data) => setItems(data.items))
      .catch((err) => setError(err.message));

  useEffect(() => {
    getCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/login");
      });
    getItems()
      .then((data) => setItems(data.items))
      .catch((err) => setError(err.message));
  }, [navigate]);

  const handleAdd = async (form) => {
    try {
      setError("");
      await createItem(form);
      await loadItems();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      setError("");
      await deleteItem(id);
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return <p className="p-8">Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Welcome, {user.name}</h1>
          <button onClick={handleLogout} className="text-blue-600 underline">Log out</button>
        </div>
        <ItemForm onAdd={handleAdd} />
        {error && <p className="text-red-600">{error}</p>}
        <ItemList items={items} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default DashboardPage;