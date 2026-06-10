import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import Dashboard from "../pages/Dashboard";
import Reservation from "../pages/Reservation";
import MyReservations from "../pages/MyReservations";
import CancelReservation from "../pages/CancelReservation";
import Home from "../pages/Home";
import HomeRedirect from "../pages/HomeRedirect";
import Profile from "../pages/Profile";
import MyBookings from "../pages/MyBookings";
import Cancellation from "../pages/Cancellation";
import TrainSearch from "../pages/TrainSearch";
import MainLayout from "../layouts/MainLayout";
import PrivateRoute from "../components/PrivateRoute";
import AdminRoute from "../components/AdminRoute";
import AdminDashboard from "../pages/AdminDashboard";
import AdminUsers from "../pages/AdminUsers";
import AdminReservations from "../pages/AdminReservations";
import AdminTrains from "../pages/AdminTrains";
import AdminCancellations from "../pages/AdminCancellations";
import AdminReports from "../pages/AdminReports";
import AdminTrainReports from "../pages/AdminTrainReports";
import AdminUserManagement from "../pages/AdminUserManagement";
import AdminReservationManagement from "../pages/AdminReservationManagement";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/train-search" element={<TrainSearch />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/my-reservations" element={<MyReservations />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/cancel-reservation" element={<CancelReservation />} />
          <Route path="/cancellation" element={<Cancellation />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      <Route element={<AdminRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUserManagement />} />
          <Route path="/admin/reservations" element={<AdminReservationManagement />} />
          <Route path="/admin/trains" element={<AdminTrains />} />
          <Route path="/admin/cancellations" element={<AdminCancellations />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/train-reports" element={<AdminTrainReports />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
