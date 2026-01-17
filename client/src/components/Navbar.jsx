import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { clearCart } from "../redux/slices/cartSlice";
import { setShowSearch } from "../redux/slices/uiSlice";
import { selectCartCount } from "../redux/slices/cartSlice";
import { toast } from "react-toastify";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const dispatch = useDispatch();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const navigate = useNavigate();
  const token = useSelector(state => state.auth.token);
  const cartCount = useSelector(selectCartCount);

  const handleLogout = () => {
    navigate("/login");
    dispatch(logout());
    dispatch(clearCart());
    toast.success("Logged out successfully");
    setMenuOpen(false);
  };

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-extrabold text-2xl"
      : "text-gray-700 hover:text-blue-500 transition font-semibold text-2xl";

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-white shadow-lg mb-5 fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-8 h-28 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/">
            <img  src={assets.logo} alt="logo" className="h-16" />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-14">
            <NavLink to="/" className={navLinkStyle}>Home</NavLink>
            <NavLink to="/collection" className={navLinkStyle}>Collection</NavLink>
            <NavLink to="/about" className={navLinkStyle}>About</NavLink>
            <NavLink to="/contact" className={navLinkStyle}>Contact</NavLink>
          </ul>

          {/* Right Icons */}
          <div className="flex items-center gap-8">
            <img onClick={()=>dispatch(setShowSearch(true))} src={assets.search_icon} className="w-7 cursor-pointer" />

            {/* Admin Button */}
            <a 
              href="https://forever-admin-eta-sandy.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:block px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition cursor-pointer"
            >
              Admin
            </a>

            {/* Profile Dropdown */}
            <div className="relative group hidden md:block">
              <img src={assets.profile_icon} className="w-7 cursor-pointer" />
              <div className="absolute right-0 mt-4 w-48 bg-white shadow-xl rounded-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
                {token ? (
                  <>
                    <Link to="/order" className="block px-5 py-3 text-lg hover:bg-gray-100 cursor-pointer">Orders</Link>
                    <p onClick={handleLogout} className="px-5 py-3 text-lg hover:bg-gray-100 cursor-pointer">Logout</p>
                  </>
                ) : (
                  <Link to="/login" className="block px-5 py-3 text-lg hover:bg-gray-100 cursor-pointer">Login</Link>
                )}
              </div>
            </div>

            {/* Cart */}
            <Link to="/cart" className="relative">
              <img src={assets.cart_icon} className="w-7" />
              <span className="absolute -top-2 -right-2 bg-black text-white text-sm w-6 h-6 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </Link>

            {/* Mobile Menu Icon */}
            <img
              src={assets.menu_icon}
              className="w-8 cursor-pointer md:hidden"
              onClick={() => setMenuOpen(true)}
            />
          </div>
        </div>
      </nav>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold">Menu</h2>
          <button onClick={() => setMenuOpen(false)} className="text-2xl">✕</button>
        </div>

        {/* Links */}
        <ul className="flex flex-col gap-8 p-8 text-xl font-semibold">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/collection" onClick={() => setMenuOpen(false)}>Collection</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </ul>

        {/* Actions */}
        <div className="border-t p-8 flex flex-col gap-6 text-xl">
          <a 
            href="https://forever-admin-eta-sandy.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="cursor-pointer hover:text-blue-500"
          >
            Admin Panel
          </a>
          {token ? (
            <>
              <Link to="/order" onClick={() => setMenuOpen(false)} className="cursor-pointer hover:text-blue-500">Orders</Link>
              <p onClick={handleLogout} className="cursor-pointer hover:text-red-500">Logout</p>
            </>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="cursor-pointer hover:text-blue-500">Login</Link>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
