import { useState } from "react";
import { deleteInvoice } from "../services/api";

function InvoiceList({ invoices, refresh }) {
  const [search, setSearch] = useState("");

  const filteredInvoices = invoices.filter((inv) =>
    inv.aciklama.toLowerCase().includes(search.toLowerCase()) ||
    inv.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="  ARA "
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-5 border p-3 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
      />

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg">

          <thead className="bg-teal-600 text-white">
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
              <tr key={inv.id} className="border-t hover:bg-gray-50 align-top">
                <td className="p-3">{inv.id}</td>
                <td className="p-3 font-medium">{inv.tutar} ₺</td>
                <td className="p-3">{inv.type}</td>

                {/* AÇIKLAMA FULL GÖRÜNÜR */}
                <td className="p-3 whitespace-pre-wrap break-words text-gray-700 leading-relaxed">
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