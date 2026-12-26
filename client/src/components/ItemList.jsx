import { daysLeft } from "../utils/date";

function getStatus(days) {
  if (days < 0) return { text: `${-days} day(s) ago`, border: "border-red-500", badge: "bg-red-100 text-red-700" };
  if (days === 0) return { text: "Today", border: "border-orange-500", badge: "bg-orange-100 text-orange-700" };
  if (days <= 7) return { text: `${days} day(s) left`, border: "border-orange-500", badge: "bg-orange-100 text-orange-700" };
  return { text: `${days} days left`, border: "border-green-500", badge: "bg-green-100 text-green-700" };
}

function ItemList({ items, onDelete, onEdit })  {
  if (items.length === 0) {
    return <p className="rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center text-slate-500">No items yet. Add your first one above.</p>;
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => {
        const status = getStatus(daysLeft(item.expiryDate));
        return (
          <li key={item._id} className={`rounded-2xl border-l-4 ${status.border} bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg`}>
            <div className="flex items-start justify-between gap-2">
              <p className="text-lg font-semibold text-slate-800">{item.title}</p>
              <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${status.badge}`}>{status.text}</span>
            </div>
            <p className="mt-1 text-sm capitalize text-slate-500">{item.category}</p>
            {item.notes && <p className="mt-2 text-sm text-slate-700">{item.notes}</p>}
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-slate-600">Due {new Date(item.expiryDate).toLocaleDateString("en-IN")}</span>
                            <div className="flex gap-3">
                <button onClick={() => onEdit(item)} className="text-blue-600 hover:underline">Edit</button>
                <button onClick={() => onDelete(item._id)} className="text-red-600 hover:underline">Delete</button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default ItemList;