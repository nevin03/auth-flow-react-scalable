import {Routes, Route, Navigate} from "react-router-dom";

import Login from "../pages/Login";
import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";
import Settings from "../pages/Settings";
import Logs from "../pages/Logs";

import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Public */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* Any authenticated user */}
      <Route element={<ProtectedRoute />}>

        <Route
          path="/home"
          element={<Home />}
        />

      </Route>

      {/* Admin only */}
      <Route
        element={
          <ProtectedRoute
            roles={["admin"]}
          />
        }
      >

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

      </Route>

      {/* Admin + Sub Admin */}
      <Route
        element={
          <ProtectedRoute
            roles={[
              "admin",
              "sub_admin",
            ]}
          />
        }
      >

        <Route
          path="/logs"
          element={<Logs />}
        />

      </Route>

      <Route
        path="/403"
        element={
          <h1>
            403 - Forbidden
          </h1>
        }
      />

      <Route path="*" element={<Navigate to="/home" replace />} />

    </Routes>
  );
}