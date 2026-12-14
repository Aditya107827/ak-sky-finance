
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import { adminApi } from "../../services/adminApi";

const statCards = [
  {
    key: "totalEnquiries",
    label: "Total Enquiries",
    description: "All customer enquiries",
    icon: "▦",
    color: "bg-blue-50 text-blue-700",
  },
  {
    key: "newEnquiries",
    label: "New Enquiries",
    description: "Awaiting follow-up",
    icon: "✉",
    color: "bg-amber-50 text-amber-700",
  },
  {
    key: "contactedEnquiries",
    label: "Contacted",
    description: "Customers contacted",
    icon: "☎",
    color: "bg-indigo-50 text-indigo-700",
  },
  {
    key: "inProgressEnquiries",
    label: "In Progress",
    description: "Currently processing",
    icon: "◷",
    color: "bg-purple-50 text-purple-700",
  },
  {
    key: "closedEnquiries",
    label: "Closed",
    description: "Completed enquiries",
    icon: "✓",
    color: "bg-green-50 text-green-700",
  },
];

function getStatusStyle(status) {
  const styles = {
    New: "bg-amber-50 text-amber-700",
    Contacted: "bg-blue-50 text-blue-700",
    "In Progress": "bg-purple-50 text-purple-700",
    Closed: "bg-green-50 text-green-700",
  };

  return styles[status] || "bg-gray-100 text-gray-700";
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [statsData, enquiryData] = await Promise.all([
          adminApi.getStats(),
          adminApi.getEnquiries("?page=1&limit=5"),
        ]);

        setStats(statsData.stats);
        setEnquiries(enquiryData.enquiries);
      } catch (err) {
        setError(err.message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="p-5 md:p-8">
          {/* Page heading */}
          <div className="mb-8">
            <p className="text-sm font-medium text-blue-700">
              Overview
            </p>

            <h1 className="mt-1 text-2xl font-bold text-[#102b4e] md:text-3xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Monitor customer enquiries and business activity.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Statistics */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-[#102b4e]">
                Enquiry Statistics
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {statCards.map((card) => (
                <div
                  key={card.key}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {card.label}
                      </p>

                      <h3 className="mt-3 text-3xl font-bold text-[#102b4e]">
                        {loading ? "—" : stats?.[card.key] ?? 0}
                      </h3>

                      <p className="mt-2 text-xs text-gray-400">
                        {card.description}
                      </p>
                    </div>

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl font-bold ${card.color}`}
                    >
                      {card.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Enquiries */}
          <section className="mt-9 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
              <div>
                <h2 className="font-bold text-[#102b4e]">
                  Recent Enquiries
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Latest customer submissions
                </p>
              </div>

              <Link
                to="/admin/enquiries"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                View All Enquiries →
              </Link>
            </div>

            {loading ? (
              <p className="p-10 text-center text-sm text-gray-500">
                Loading enquiries...
              </p>
            ) : enquiries.length === 0 ? (
              <p className="p-10 text-center text-sm text-gray-500">
                No enquiries found.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-gray-500">
                    <tr>
                      <th className="px-5 py-4 md:px-6">Customer</th>
                      <th className="px-5 py-4">Loan Type</th>
                      <th className="px-5 py-4">Amount</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {enquiries.map((item) => (
                      <tr
                        key={item._id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4 md:px-6">
                          <p className="font-semibold text-gray-800">
                            {item.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {item.phone}
                          </p>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                          {item.loanType}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                          {item.loanAmount != null
                            ? `₹${item.loanAmount.toLocaleString("en-IN")}`
                            : "Not specified"}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(item.status)}`}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          <Link
                            to={`/admin/enquiries/${item._id}`}
                            className="font-semibold text-blue-700 hover:underline"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
