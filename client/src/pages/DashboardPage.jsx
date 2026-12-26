import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import ItemList from "../components/ItemList";
import { getCurrentUser } from "../services/auth.service";
import { createItem, deleteItem, getItems, updateItem } from "../services/item.service";
import { daysLeft } from "../utils/date";
import { categories } from "../utils/categories";

function DashboardPage() {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
    const [editing, setEditing] = useState(null);
      const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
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
  const handleSave = async (form) => {
    try {
      setError("");
      if (editing) await updateItem(editing._id, form);
      else await createItem(form);
      setEditing(null);
      await loadItems();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const handleEdit = (item) => {
    setEditing(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      setError("");
      await deleteItem(id);
            if (editing?._id === id) setEditing(null);
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  const visibleItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || item.category === filter)
  );
  if (!user) return <p className="p-8">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between p-6">
          <div>
            <p className="text-sm opacity-80">SmartLife</p>
            <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
          </div>
          <button onClick={handleLogout} className="rounded-lg bg-white/20 px-4 py-2 hover:bg-white/30">Log out</button>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-5 p-6">
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            ["Total", items.length],
            ["Due in 7 days", items.filter((i) => daysLeft(i.expiryDate) >= 0 && daysLeft(i.expiryDate) <= 7).length],
            ["Past", items.filter((i) => daysLeft(i.expiryDate) < 0).length],
          ].map(([label, count]) => (
            <div key={label} className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-3xl font-bold text-blue-600">{count}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>
              <ItemForm key={editing?._id || "new"} editing={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        {error && <p className="text-red-600">{error}</p>}
              <div className="flex flex-col gap-3 sm:flex-row">
          <input className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2" placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="rounded-xl border border-slate-300 bg-white px-4 py-2" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        {items.length > 0 && visibleItems.length === 0 ? (
          <p className="text-center text-slate-500">No matching items.</p>
        ) : (
          <ItemList items={visibleItems} onDelete={handleDelete} onEdit={handleEdit} />
        )}
      </main>
    </div>
  );
}

export default DashboardPage;