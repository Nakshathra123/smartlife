function ItemList({ items, onDelete }) {
  if (items.length === 0) return <p className="text-slate-600">No items yet.</p>;

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item._id} className="flex justify-between items-center bg-white p-4 rounded-xl shadow">
          <div>
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-slate-600">
              {item.category} · due on {new Date(item.expiryDate).toLocaleDateString("en-IN")}
            </p>
            {item.notes && <p className="text-sm text-slate-700">{item.notes}</p>}
          </div>
          <button onClick={() => onDelete(item._id)} className="text-red-600">Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default ItemList;