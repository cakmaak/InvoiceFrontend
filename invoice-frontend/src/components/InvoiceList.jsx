import { useState } from "react";
import { deleteInvoice } from "../services/api";

function InvoiceList({ invoices, refresh }) {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Filtreleme: arama + tarih
  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.aciklama.toLowerCase().includes(search.toLowerCase()) ||
      inv.type.toLowerCase().includes(search.toLowerCase());

    const matchesStartDate = startDate ? inv.faturaTarihi >= startDate : true;
    const matchesEndDate = endDate ? inv.faturaTarihi <= endDate : true;

    return matchesSearch && matchesStartDate && matchesEndDate;
  });

  return (
    <div>
      {/* SEARCH + DATE FILTER */}
      <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-5 space-y-2 md:space-y-0">
        <input
          type="text"
          placeholder="Ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
        />

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
        />
      </div>

      {/* TABLE CONTAINER WITH SCROLL & SOFT BACKGROUND */}
      <div className="overflow-auto max-h-[500px] border border-gray-300 rounded-lg bg-gray-100 shadow">
        <table className="min-w-full border-collapse">
          <thead className="bg-teal-600 text-white sticky top-0">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Tutar</th>
              <th className="p-3 text-left">Tip</th>
              <th className="p-3 text-left w-80">Açıklama</th>
              <th className="p-3 text-left">Tarih</th>
              <th className="p-3 text-left">İşlem</th>
            </tr>
          </thead>

          <tbody>
            {filteredInvoices.map((inv) => (
              <tr
                key={inv.id}
                className="border-t hover:bg-gray-200 align-top transition"
              >
                <td className="p-3">{inv.id}</td>
                <td className="p-3 font-medium">{inv.tutar} ₺</td>
                <td className="p-3">{inv.type}</td>
                <td className="p-3 whitespace-pre-wrap break-words leading-relaxed text-gray-700">
                  {inv.aciklama}
                </td>
                <td className="p-3">{inv.faturaTarihi}</td>
                <td className="p-3">
                  <button
                    onClick={async () => {
                      await deleteInvoice(inv.id);
                      refresh();
                    }}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}

            {filteredInvoices.length === 0 && (
              <tr>
                <td colSpan="6" className="p-5 text-center text-gray-500">
                  Sonuç bulunamadı.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InvoiceList;