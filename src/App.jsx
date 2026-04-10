import { Routes, Route } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentBoard from "./pages/StudentBoard";
import AdminBoard from "./pages/AdminBoard";
import MentalHealth from "./pages/MentalHealth";
import Fitness from "./pages/Fitness";
import Nutrition from "./pages/Nutrition";
import Tracker from "./pages/Tracker";
import Counseling from "./pages/Counseling";
import Hotline from "./pages/Hotline";

function DashboardRoute() {
  const { user } = useAuth();
  if (!user) return null;
  return user.role === "admin" ? <AdminBoard /> : <StudentBoard />;
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardRoute />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-board"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentBoard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-board"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminBoard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mental-health"
          element={
            <ProtectedRoute>
              <MentalHealth />
            </ProtectedRoute>
          }
        />
        <Route
          path="/fitness"
          element={
            <ProtectedRoute>
              <Fitness />
            </ProtectedRoute>
          }
        />
        <Route
          path="/nutrition"
          element={
            <ProtectedRoute>
              <Nutrition />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tracker"
          element={
            <ProtectedRoute>
              <Tracker />
            </ProtectedRoute>
          }
        />
        <Route
          path="/counseling"
          element={
            <ProtectedRoute>
              <Counseling />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hotline"
          element={
            <ProtectedRoute>
              <Hotline />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;