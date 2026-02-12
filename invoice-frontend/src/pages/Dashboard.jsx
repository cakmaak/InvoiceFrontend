import { useEffect, useState } from "react";
import { getInvoices } from "../services/api";
import InvoiceForm from "../components/InvoiceForm";
import InvoiceList from "../components/InvoiceList";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [invoices, setInvoices] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    const data = await getInvoices();
    setInvoices(data);
  };

  useEffect(() => {
    const isAuth = localStorage.getItem("auth");
    if (!isAuth) {
      navigate("/");
    }
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10 bg-white p-6 rounded-xl shadow-md">

          <div className="flex items-center gap-4">
            <img
              src="https://res.cloudinary.com/diyibvvua/image/upload/v1770716217/ChatGPT_Image_10_%C5%9Eub_2026_11_15_42_cqpnnt.png"
              alt="Logo"
              className="w-14 h-14 object-contain"
            />
            <h1 className="text-3xl font-bold text-gray-800">
              FATURA PANEL<span className="text-teal-600"> Alizone</span>
            </h1>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem("auth");
              navigate("/");
            }}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Çıkış Yap
          </button>
        </div>

        {/* FORM PANEL */}
        <div className="bg-white p-8 rounded-xl shadow-md mb-10 max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold mb-6 text-gray-700 text-center">
            Yeni Fatura Ekle
          </h2>
          <InvoiceForm refresh={fetchData} />
        </div>

        {/* LIST PANEL - FULL WIDTH */}
        <div className="bg-white p-8 rounded-xl shadow-md w-full">
          <h2 className="text-xl font-semibold mb-6 text-gray-700">
            Fatura Listesi
          </h2>
          <InvoiceList invoices={invoices} refresh={fetchData} />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;