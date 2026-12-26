import { useState } from "react";

const empty = { title: "", category: "document", expiryDate: "", notes: "" };
const style = "w-full rounded-xl border border-slate-300 px-3 py-2 sm:w-auto";
const categories = [
  ["document", "Document"], ["warranty", "Warranty"], ["insurance", "Insurance"],
  ["subscription", "Subscription"], ["vehicle service", "Vehicle service"],
  ["bill payment", "Bill payment"], ["exam fee", "Exam / college fee"],
  ["relative visit", "Visit relatives"], ["meet friends", "Meet friends"],
  ["function", "Marriage / function"], ["other", "Other"],
];

function ItemForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(
    editing
      ? { title: editing.title, category: editing.category, expiryDate: editing.expiryDate.slice(0, 10), notes: editing.notes || "" }
      : empty
  );

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, notes: form.category === "other" ? form.notes : "" };
    if (await onSave(data)) setForm(empty);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 rounded-2xl bg-white p-4 shadow-sm">
      <input className={style} name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <select className={style} name="category" value={form.category} onChange={handleChange}>
        {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <input className={style} name="expiryDate" type="date" value={form.expiryDate} onChange={handleChange} required />
      {form.category === "other" && (
        <textarea className={`${style} sm:!w-full`} name="notes" placeholder="Describe the purpose" value={form.notes} onChange={handleChange} required />
      )}
      <button className="rounded-xl bg-blue-600 px-5 py-2 text-white">{editing ? "Save changes" : "Add"}</button>
      {editing && <button type="button" onClick={onCancel} className="px-3 text-slate-600">Cancel</button>}
    </form>
  );
}

export default ItemForm;