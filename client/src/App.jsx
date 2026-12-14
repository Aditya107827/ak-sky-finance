
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";

import Home from "./pages/Home";
import Loans from "./pages/Loans";
import LoanDetails from "./pages/LoanDetails";
import Contact from "./pages/Contact";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminEnquiries from "./pages/admin/AdminEnquiries";
import EnquiryDetails from "./pages/admin/EnquiryDetails";
import AdminProfile from "./pages/admin/AdminProfile";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Routes>
        {/* Public Website */}

        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />

        <Route
          path="/loans"
          element={
            <MainLayout>
              <Loans />
            </MainLayout>
          }
        />

        {/* Individual Loan Details */}
        <Route
          path="/loan-services/:slug"
          element={
            <MainLayout>
              <LoanDetails />
            </MainLayout>
          }
        />

        <Route
          path="/contact"
          element={
            <MainLayout>
              <Contact />
            </MainLayout>
          }
        />

        {/* Public Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          <Route path="/admin/enquiries" element={<AdminEnquiries />} />

          <Route
            path="/admin/enquiries/:id"
            element={<EnquiryDetails />}
          />

          <Route
            path="/admin/profile"
            element={<AdminProfile />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
