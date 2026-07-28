import "./InvoiceList.css";

type Invoice = {
  id: string;
  date: string;
  status: "paid" | "pending" | "failed";
  total: string;
  currency: string;
};

type Props = {
  invoices: Invoice[];
};

export default function InvoiceList({ invoices }: Props) {
  const generatedAt = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <section className="invoice-list" aria-labelledby="invoice-list-title">
      <div className="invoice-list__print-header" aria-hidden="true">
        <div>
          <h2 id="invoice-list-title" className="invoice-list__title">
            Billing history
          </h2>
          <p className="invoice-list__subtitle">
            Printable invoice summary for records and reconciliation.
          </p>
        </div>
        <p className="invoice-list__meta">Generated {generatedAt}</p>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="invoice-list__desktop hidden md:block">
        <table className="invoice-list__table w-full border border-gray-300 rounded-lg overflow-hidden">
          <caption className="invoice-list__sr-only">Billing history invoices and payment status</caption>
          <thead className="bg-gray-100 text-left">
            <tr>
              <th scope="col" className="p-3">
                Invoice
              </th>
              <th scope="col" className="p-3">
                Date
              </th>
              <th scope="col" className="p-3">
                Status
              </th>
              <th scope="col" className="p-3">
                Total
              </th>
              <th scope="col" className="p-3"></th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-t">
                <td className="p-3 font-medium">{inv.id}</td>
                <td className="p-3">{inv.date}</td>

                <td className="p-3">
                  <span
                    className={`invoice-list__status invoice-list__status--${inv.status} px-2 py-1 rounded text-sm`}
                  >
                    {inv.status}
                  </span>
                </td>

                <td className="p-3">
                  {inv.total} {inv.currency}
                </td>

                <td className="p-3">
                  <button
                    className="invoice-list__download text-blue-600 hover:underline"
                    aria-label={`Download invoice ${inv.id}`}
                    type="button"
                  >
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="invoice-list__mobile md:hidden space-y-3">
        {invoices.map((inv) => (
          <div
            key={inv.id}
            className="border p-4 rounded-lg shadow-sm bg-white"
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold">{inv.id}</span>
              <span
                className={`invoice-list__status invoice-list__status--${inv.status} px-2 py-1 text-xs rounded`}
              >
                {inv.status}
              </span>
            </div>

            <div className="mt-2 text-sm text-gray-600">
              Date: {inv.date}
            </div>

            <div className="mt-1 font-medium">
              {inv.total} {inv.currency}
            </div>

            <button
              className="invoice-list__download mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              aria-label={`Download invoice ${inv.id}`}
              type="button"
            >
              Download
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}