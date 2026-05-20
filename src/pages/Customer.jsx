import PageHeader from "../components/PageHeader";
import data from "../assets/Data.json";

export default function Customer() {
  return (
    <div className="min-h-screen bg-gray-50/50 pb-8">
      <PageHeader
        title="Customer Management"
        breadcrumb={["Dashboard", "Customer"]}
      >
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all 
        shadow-lg shadow-indigo-200 active:scale-95">
          <span>+ Add Customer</span>
        </button>
      </PageHeader>

      <div className="px-6 -mt-2">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer ID</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer Name</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Loyalty</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {data.customers.map((item, index) => (
                  <tr
                    key={index}
                    className="group hover:bg-indigo-50/30 transition-colors duration-200"
                  >
                    {/* Customer ID */}
                    <td className="p-4">
                      <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                        {item.customerId}
                      </span>
                    </td>

                    {/* Customer Name */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                          {item.customerName.charAt(0)}
                        </div>
                        <span className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                          {item.customerName}
                        </span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="p-4 text-sm text-gray-500 italic">
                      {item.email}
                    </td>

                    {/* Phone */}
                    <td className="p-4 text-sm text-gray-600 font-medium">
                      {item.phone}
                    </td>

                    {/* Loyalty Status (Sesuai Gambar: Bronze, Silver, Gold) */}
                    <td className="p-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase border ${
                        item.loyalty === "Gold"
                          ? "bg-amber-50 text-amber-600 border-amber-200 shadow-sm shadow-amber-50"
                          : item.loyalty === "Silver"
                          ? "bg-slate-100 text-slate-600 border-slate-200"
                          : "bg-orange-50 text-orange-600 border-orange-200"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${
                          item.loyalty === "Gold" ? "bg-amber-400" : item.loyalty === "Silver" ? "bg-slate-400" : "bg-orange-400"
                        }`}></span>
                        {item.loyalty}
                      </span>
                    </td>

                    {/* Action Column */}
                    <td className="p-4 text-center">
                      <button className="text-gray-400 hover:text-indigo-600 transition-colors p-2 hover:bg-white rounded-lg border border-transparent hover:border-gray-100 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 Ayo.121 2.121 0 013 3L7 20H4v-3L14.586 3.586z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Footer Info */}
          <div className="p-4 bg-gray-50/30 border-t border-gray-100 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">
             Total Database: {data.customers.length} entries
             <div className="flex gap-2">
                <button className="px-4 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-indigo-600 hover:border-indigo-200 transition shadow-sm">Prev</button>
                <button className="px-4 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-indigo-600 hover:border-indigo-200 transition shadow-sm">Next</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}