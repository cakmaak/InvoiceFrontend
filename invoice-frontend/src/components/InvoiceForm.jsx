import { useState } from "react";
import { addInvoice } from "../services/api";

const invoiceTypes = ["Gelir", "Gider", "KomisyonTutarı", "FirmayaÖdenen"];

function InvoiceForm({ refresh }) {
  const [form, setForm] = useState({
    tutar: "",
    type: "Gelir",
    aciklama: "",
    faturaTarihi: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addInvoice({
      ...form,
      tutar: Number(form.tutar)
    });

    refresh();

    setForm({
      tutar: "",
      type: "Gelir",
      aciklama: "",
      faturaTarihi: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        type="number"
        name="tutar"
        placeholder="Tutar"
        value={form.tutar}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
        required
      />

      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
      >
        {invoiceTypes.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>

      {/* BÜYÜK AÇIKLAMA ALANI */}
      <textarea
        name="aciklama"
        placeholder="Açıklama"
        value={form.aciklama}
        onChange={handleChange}
        rows="4"
        className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none resize-none"
        required
      />

      <input
        type="date"
        name="faturaTarihi"
        value={form.faturaTarihi}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
        required
      />

      <button
        type="submit"
        className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition font-semibold"
      >
        Fatura Ekle
      </button>
    </form>
  );
}

export default InvoiceForm;