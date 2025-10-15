import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./index.css";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// ✅ Lazy-load major pages for performance
const App = lazy(() => import("./App.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Register = lazy(() => import("./pages/Register.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

// ✅ Authentication helper
const isAuthenticated = () => !!localStorage.getItem("VITE_API_TOKEN");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-screen bg-[#0a051a] text-white">
            <p className="text-lg font-medium animate-pulse">
              Loading Dashboard...
            </p>
          </div>
        }
      >
        <Routes>
          {/* ✅ Protected Dashboard */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <App />
              </ProtectedRoute>
            }
          />

          {/* ✅ Public Auth Routes */}
          <Route
            path="/login"
            element={
              isAuthenticated() ? <Navigate to="/" replace /> : <Login />
            }
          />
          <Route
            path="/register"
            element={
              isAuthenticated() ? <Navigate to="/" replace /> : <Register />
            }
          />

          {/* ✅ Fallback 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {/* ✅ Toast Notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "rgba(25, 20, 60, 0.9)",
            color: "#fff",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
          },
        }}
      />
    </BrowserRouter>
  </StrictMode>
);