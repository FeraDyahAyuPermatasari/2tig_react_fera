import React, { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import './assets/tailwind.css';

// Import Layout (Tetap normal)
import MainLayout  from "./layouts/MainLayout";
import AuthLayout  from "./layouts/AuthLayout";
import GuestLayout from "./layouts/GuestLayout";

// Import Komponen Loading
import Loading from "./components/Loading";

// Lazy Loading untuk halaman di folder /pages
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Order     = lazy(() => import("./pages/Order"));
const Customer  = lazy(() => import("./pages/Customer"));
const NotFound  = lazy(() => import("./pages/NotFound"));
const Guest     = lazy(() => import("./pages/Guest"));

// Lazy Loading untuk halaman di folder /pages/auth
const Login    = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const Forgot   = lazy(() => import("./pages/auth/Forgot"));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>

        {/* ── Landing Page (GuestLayout) ── */}
        <Route element={<GuestLayout />}>
          <Route path="/guest" element={<Guest />} />
        </Route>

        {/* ── Kelompok Route dengan Sidebar & Header (MainLayout) ── */}
        <Route element={<MainLayout />}>
          <Route path="/"         element={<Dashboard />} />
          <Route path="/order"    element={<Order />} />
          <Route path="/customer" element={<Customer />} />
          <Route path="*"         element={<NotFound />} />
        </Route>

        {/* ── Kelompok Route Khusus Autentikasi (AuthLayout) ── */}
        <Route element={<AuthLayout />}>
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot"   element={<Forgot />} />
        </Route>

      </Routes>
    </Suspense>
  );
}

export default App;