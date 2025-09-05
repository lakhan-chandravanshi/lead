import React, { useState } from "react";

function LeadForm({ onAddLead }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      alert("Name, Email, and Phone are required!");
      return;
    }
    onAddLead(form);
    setForm({ name: "", email: "", phone: "", note: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 max-w-md mx-auto">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full mb-2 p-2 border rounded" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full mb-2 p-2 border rounded" />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full mb-2 p-2 border rounded" />
      <textarea name="note" value={form.note} onChange={handleChange} placeholder="Note" className="w-full mb-2 p-2 border rounded" />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Add Lead</button>
    </form>
  );
}

export default LeadForm;
