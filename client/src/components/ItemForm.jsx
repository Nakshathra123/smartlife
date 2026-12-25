import { useState } from "react";

const empty = { title: "", category: "document", expiryDate: "", notes: "" };
const style = "border border-slate-300 rounded-lg px-3 py-2";

function ItemForm({ onAdd }) {
  const [form, setForm] = useState(empty);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (await onAdd(form)) setForm(empty);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 bg-white p-4 rounded-xl shadow">
      <input className={style} name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <select className={style} name="category" value={form.category} onChange={handleChange}>
        <option value="document">Document</option>
        <option value="warranty">Warranty</option>
        <option value="insurance">Insurance</option>
        <option value="subscription">Subscription</option>
        <option value="vehicle service">Vehicle service</option>
        <option value="bill payment">Bill payment</option>
        <option value="exam fee">Exam / college fee</option>
        <option value="relative visit">Visit relatives</option>
        <option value="meet friends">Meet friends</option>
        <option value="function">Marriage / function</option>
        <option value="other">Other</option>
      </select>
      <input className={style} name="expiryDate" type="date" value={form.expiryDate} onChange={handleChange} required />
      {form.category === "other" && (
        <textarea className={`${style} w-full`} name="notes" placeholder="Describe the purpose" value={form.notes} onChange={handleChange} required />
      )}
      <button className="bg-blue-600 text-white rounded-lg px-4 py-2">Add</button>
    </form>
  );
}

export default ItemForm;