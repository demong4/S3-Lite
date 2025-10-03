// src/App.jsx
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import FileDashboard from "./components/FileDashboard";
import { Toaster } from "react-hot-toast";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null); // optional: store user info

  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username"); // if you store username
    if (token) {
      setIsLoggedIn(true);
      if (username) setUser({ username });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
        <Routes>
          {/* Dashboard */}
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <FileDashboard user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Login Page */}
          <Route
            path="/login"
            element={
              <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6 px-4">
                <h1 className="text-4xl font-bold mb-6 tracking-wide text-gray-100">S3 Lite</h1>
                <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-700">
                  <Login
                    onLogin={() => {
                      setIsLoggedIn(true);
                      const username = localStorage.getItem("username");
                      if (username) setUser({ username });
                    }}
                  />
                  <p className="mt-4 text-center text-gray-400">
                    Don’t have an account?{" "}
                    <Link to="/signup" className="hover:underline text-gray-200">
                      Sign up
                    </Link>
                  </p>
                </div>
              </div>
            }
          />

          {/* Signup Page */}
          <Route
            path="/signup"
            element={
              <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6 px-4">
                <h1 className="text-4xl font-bold mb-6 tracking-wide text-gray-100">S3 Lite</h1>
                <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-700">
                  <Signup />
                  <p className="mt-4 text-center text-gray-400">
                    Already have an account?{" "}
                    <Link to="/login" className="hover:underline text-gray-200">
                      Login
                    </Link>
                  </p>
                </div>
              </div>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Toaster position="top-right" reverseOrder={false} />
      </div>
    </Router>
  );
}

export default App;
