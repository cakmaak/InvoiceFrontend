const API_BASE = "https://invoiceanalysisalizone-production.up.railway.app/alizone";

export const getInvoices = async () => {
  const res = await fetch(`${API_BASE}/getall`);
  return res.json();
};

export const addInvoice = async (data) => {
  await fetch(`${API_BASE}/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

export const deleteInvoice = async (id) => {
  await fetch(`${API_BASE}/dell/${id}`, {
    method: "DELETE"
  });
};