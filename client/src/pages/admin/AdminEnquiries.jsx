
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import { adminApi } from "../../services/adminApi";

const statuses = ["New", "Contacted", "In Progress", "Closed"];

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });

      if (search.trim()) params.set("search", search.trim());
      if (status) params.set("status", status);

      const data = await adminApi.getEnquiries(`?${params.toString()}`);

      setEnquiries(data.enquiries);
      setTotalPages(Math.max(1, data.totalPages));
    } catch (err) {
      setError(err.message || "Unable to load enquiries.");
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusFilter(value) {
    setStatus(value);
    setPage(1);
  }

  async function handleStatusUpdate(id, newStatus) {
    setUpdatingId(id);
    setError("");

    try {
      await adminApi.updateEnquiryStatus(id, newStatus);
      await loadEnquiries();
    } catch (err) {
      setError(err.message || "Unable to update status.");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="p-6 md:p-8">
          <div className="mb-8">
            <Link
              to="/admin/dashboard"
              className="text-sm font-medium text-blue-700 hover:underline"
            >
              ← Back to Dashboard
            </Link>

            <h1 className="mt-4 text-2xl font-bold text-[#102b4e]">
              Enquiry Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              View and manage customer loan enquiries.
            </p>
          </div>

          <div className="mb-6 flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 md:flex-row">
            <input
              type="search"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by customer name or phone..."
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#102b4e]"
            />

            <select
              value={status}
              onChange={(e) => handleStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#102b4e]"
            >
              <option value="">All Statuses</option>
              {statuses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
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
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Loan Type</th>
                      <th className="px-5 py-4">Amount</th>
                      <th className="px-5 py-4">Date</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {enquiries.map((item) => (
                      <tr key={item._id} className="hover:bg-slate-50">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-800">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {item.phone}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {item.loanType}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {item.loanAmount != null
                            ? `₹${item.loanAmount.toLocaleString("en-IN")}`
                            : "Not specified"}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                          {new Date(item.createdAt).toLocaleDateString("en-IN")}
                        </td>

                        <td className="px-5 py-4">
                          <select
                            value={item.status}
                            disabled={updatingId === item._id}
                            onChange={(e) =>
                              handleStatusUpdate(item._id, e.target.value)
                            }
                            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#102b4e] disabled:opacity-50"
                          >
                            {statuses.map((itemStatus) => (
                              <option key={itemStatus} value={itemStatus}>
                                {itemStatus}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-5 py-4">
                          <Link
                            to={`/admin/enquiries/${item._id}`}
                            className="font-medium text-blue-700 hover:underline"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Page {page} of {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={page >= totalPages || loading}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
