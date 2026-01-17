import React from "react";
import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/SIdebar";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Add from "./pages/Add";
import List from "./pages/List";
import Order from "./pages/Order";
import Login from "./pages/Login";

 export const backendurl = import.meta.env.VITE_BACKEND_URL

const App = () => {
  const [token, setToken] = React.useState(localStorage.getItem("token")?localStorage.getItem("token"):"");

  useEffect(() => {
    localStorage.setItem("token",token)
  }, [token]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <ToastContainer/>

      {/* If NOT logged in */}
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          {/* Navbar */}
          <Navbar setToken={setToken} />

          {/* Layout */}
          <div className="flex 
                          pt-28 sm:pt-32 lg:pt-40">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main
              className="
                flex-1
                ml-20 md:ml-72 lg:ml-80
                p-6 sm:p-8
              "
            >
              <Routes>
                <Route path="/" element={<Add token={token} />} />
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/order" element={<Order token={token} />} />
              </Routes>
            </main>
          </div>
        </>
      )}

    </div>
  );
};

export default App;
