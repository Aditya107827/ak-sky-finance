
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import { adminApi } from "../../services/adminApi";

const statuses = ["New", "Contacted", "In Progress", "Closed"];

export default function EnquiryDetails() {
  const { id } = useParams();

  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchEnquiry() {
      try {
        const data = await adminApi.getEnquiryById(id);
        setEnquiry(data.enquiry);
      } catch (err) {
        setError(err.message || "Unable to load enquiry.");
      } finally {
        setLoading(false);
      }
    }

    fetchEnquiry();
  }, [id]);

  async function updateStatus(newStatus) {
    setUpdating(true);
    setError("");
    setMessage("");

    try {
      const data = await adminApi.updateEnquiryStatus(id, newStatus);
      setEnquiry(data.enquiry);
      setMessage("Enquiry status updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update status.");
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="p-6 md:p-8">
          <Link
            to="/admin/enquiries"
            className="text-sm font-medium text-blue-700 hover:underline"
          >
            ← Back to Enquiries
          </Link>

          <h1 className="mb-6 mt-5 text-2xl font-bold text-[#102b4e]">
            Enquiry Details
          </h1>

          {loading && (
            <p className="text-gray-500">Loading enquiry...</p>
          )}

          {error && (
            <p role="alert" className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          {!loading && enquiry && (
            <div className="max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-bold text-[#102b4e]">
                Customer Information
              </h2>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-gray-500">Customer Name</p>
                  <p className="mt-1 font-semibold text-gray-800">
                    {enquiry.name}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="mt-1 font-semibold text-gray-800">
                    {enquiry.phone}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Loan Type</p>
                  <p className="mt-1 font-semibold text-gray-800">
                    {enquiry.loanType}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Requested Amount</p>
                  <p className="mt-1 font-semibold text-gray-800">
                    {enquiry.loanAmount != null
                      ? `₹${enquiry.loanAmount.toLocaleString("en-IN")}`
                      : "Not specified"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Submitted On</p>
                  <p className="mt-1 font-semibold text-gray-800">
                    {new Date(enquiry.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Consent</p>
                  <p className="mt-1 font-semibold text-gray-800">
                    {enquiry.consent ? "Provided" : "Not provided"}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <label
                  htmlFor="enquiryStatus"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Update Enquiry Status
                </label>

                <select
                  id="enquiryStatus"
                  value={enquiry.status}
                  disabled={updating}
                  onChange={(e) => updateStatus(e.target.value)}
                  className="w-full max-w-xs rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#102b4e] disabled:opacity-50"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                {message && (
                  <p role="status" className="mt-3 text-sm text-green-700">
                    {message}
                  </p>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
