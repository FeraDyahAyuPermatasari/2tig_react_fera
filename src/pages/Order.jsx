import PageHeader from "../components/PageHeader";
import data from "../assets/Data.json";

export default function Order() {
  return (
    <div className="min-h-screen bg-gray-50/50 pb-8">
      <PageHeader
        title="Orders"
        breadcrumb={["Dashboard", "Orders"]}
      >
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all 
        shadow-lg shadow-indigo-200 active:scale-95">
          <span>+ Add Orders</span>
        </button>
      </PageHeader>

      <div className="px-6 -mt-2">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Price</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order Date</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {data.orders.map((item, index) => (
                  <tr
                    key={index}
                    className="group hover:bg-indigo-50/30 transition-colors duration-200"
                  >
                    {/* Order ID */}
                    <td className="p-4">
                      <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                        #{item.orderId}
                      </span>
                    </td>

                    {/* Customer Name with Avatar (Sama dengan halaman Customer) */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-100 to-purple-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-xs shadow-sm">
                          {item.customerName.charAt(0)}
                        </div>
                        <span className="font-semibold text-gray-800">{item.customerName}</span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase border ${
                        item.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                          : item.status === "Pending"
                          ? "bg-amber-50 text-amber-700 border-amber-100"
                          : "bg-rose-50 text-rose-700 border-rose-100"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                          item.status === "Completed" ? "bg-emerald-500" : item.status === "Pending" ? "bg-amber-500" : "bg-rose-500"
                        }`}></span>
                        {item.status}
                      </span>
                    </td>

                    {/* Total Price */}
                    <td className="p-4">
                      <span className="font-bold text-gray-700">
                        Rp {item.totalPrice.toLocaleString('id-ID')}
                      </span>
                    </td>

                    {/* Order Date */}
                    <td className="p-4 text-sm text-gray-500">
                      {item.orderDate}
                    </td>

                    {/* Action Button */}
                    <td className="p-4 text-center">
                      <button className="text-gray-400 hover:text-indigo-600 transition-colors p-2 hover:bg-white rounded-lg border border-transparent hover:border-gray-100 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Footer Info */}
          <div className="p-4 bg-gray-50/30 border-t border-gray-100 flex justify-between items-center text-xs font-medium text-gray-400 uppercase">
             Showing {data.orders.length} orders
             <div className="flex gap-2">
                <button className="px-3 py-1 bg-white border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 transition lowercase">Prev</button>
                <button className="px-3 py-1 bg-white border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 transition lowercase">Next</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}