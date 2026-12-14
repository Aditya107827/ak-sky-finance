
import { useState } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import { adminApi } from "../../services/adminApi";

export default function AdminProfile() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setMessage("");
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    if (form.newPassword !== form.confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (form.newPassword.length < 12) {
      setError("New password must contain at least 12 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const data = await adminApi.changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      setMessage(data.message);

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(err.message || "Unable to change password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

        <main className="p-5 md:p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#102b4e]">
              Admin Profile
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your account security and password.
            </p>
          </div>

          <section className="max-w-2xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#102b4e]">
              Change Password
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Choose a strong password with at least 12 characters.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="currentPassword"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Current Password
                </label>

                <input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  autoComplete="current-password"
                  value={form.currentPassword}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#102b4e]"
                />
              </div>

              <div>
                <label
                  htmlFor="newPassword"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  New Password
                </label>

                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  autoComplete="new-password"
                  value={form.newPassword}
                  onChange={handleChange}
                  minLength={12}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#102b4e]"
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Confirm New Password
                </label>

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  minLength={12}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#102b4e]"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}

              {message && (
                <p role="status" className="text-sm text-green-700">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-[#102b4e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#193e68] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Updating..." : "Change Password"}
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}
