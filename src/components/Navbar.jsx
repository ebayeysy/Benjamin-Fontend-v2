import React, { useState, useEffect, useRef } from 'react'
import Logo from '../assets/img/keyauth.png'
import { FaBars, FaUserCircle, FaBug, FaChessQueen, } from "react-icons/fa";
import { IoLogOut } from "react-icons/io5";
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { MdAdminPanelSettings } from "react-icons/md";

export default function Navbar() {
  const [toggle, setToggle] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dropdownOpenMobile, setDropdownOpenMobile] = useState(false);
  const [dropdownOpenDesktop, setDropdownOpenDesktop] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const mobileRef = useRef(null);
  const desktopRef = useRef(null);
  const [user, setUser] = useState(null);

  const getStoredUser = () => {
    const userItem = localStorage.getItem('user');
    try {
      if (userItem) {
        return JSON.parse(userItem);
      }
      return null;
    } catch (e) {
      console.error("Error parsing user data from localStorage:", e);
      localStorage.removeItem('user');
      return null;
    }
  };

  useEffect(() => {
    const storedUser = getStoredUser();
    setUser(storedUser);
    setIsLoggedIn(!!storedUser);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileRef.current && !mobileRef.current.contains(event.target)) {
        setDropdownOpenMobile(false);
      }
      if (desktopRef.current && !desktopRef.current.contains(event.target)) {
        setDropdownOpenDesktop(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const updatetoggle = () => setToggle((s) => !s);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    navigate('/');
  };


  return (
    <nav className="w-full z-50 shadow-xl sticky top-0 backdrop-blur-xl bg-[#070707]/50">
      <div className='container mx-auto max-w-[1320px] py-2 items-center relative'>
        <div className="relative flex items-center gap-4 py-4">
          {/* Logo + Title */}
          <div className="hidden md:flex items-center gap-3">
            <img src={Logo} alt="Logo" className="w-11 h-11 object-contain" />
            <Link to="/" className="text-xl font-bold text-white hover:text-blue-400 transition-all">
              Fullreal
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex items-center justify-between w-full md:hidden px-6">
            <FaBars onClick={updatetoggle} className="text-white text-2xl cursor-pointer" />

            {isLoggedIn ? (
              <div className="relative" ref={mobileRef}>
                <FaUserCircle
                  className="text-white text-2xl cursor-pointer"
                  onClick={() => setDropdownOpenMobile((s) => !s)}
                />
                {dropdownOpenMobile && (
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-gray-700 bg-[#0B0B0B] backdrop-blur-md overflow-hidden z-50 shadow-2xl p-2">
                    <div className="px-3 py-2">
                      <p className="text-sm font-semibold text-white mb-1">{user?.username}</p>
                      <p className="text-xs text-gray-400">{user?.email}</p>
                    </div>

                    <hr className="my-2 border-gray-700/70" />

                    <Link to="/dashboard" className="block w-full px-3 py-2 text-gray-300 rounded-lg bg-[#1B1B1B] hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all font-medium text-sm mb-1">Dashboard</Link>
                    <Link to="/settings" className="block w-full px-3 py-2 text-gray-300 rounded-lg bg-[#1B1B1B] hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all font-medium text-sm mb-1">Account Settings</Link>
                    <Link to="/store" className="block w-full px-3 py-2 text-gray-300 rounded-lg bg-[#1B1B1B] hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all font-medium text-sm mb-1">Create Team</Link>
                    {user?.rank === 1 && (
                      <Link
                        to="/admin"
                        className="w-full flex items-center justify-between px-3 py-2 text-gray-300 rounded-lg bg-[#1B1B1B] hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all font-medium text-sm mb-1"
                      >
                        <span>Admin Panel</span>
                        <MdAdminPanelSettings className="text-lg" />
                      </Link>
                    )}
                    <button onClick={handleLogout} className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-red-400 rounded-lg hover:bg-red-500/10 active:bg-red-500 transition-all mt-2">
                      <span>Logout</span>
                      <IoLogOut className="text-lg" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link className="block px-3 py-2 text-gray-300 rounded-lg bg-[#1B2C96] hover:bg-blue-500 active:bg-blue-700 transition-all font-semibold text-sm" to="/login">
                Login
              </Link>
            )}
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex flex-1 justify-center">
            <ul className="flex items-center gap-4 text-white">
              <li>
                <Link to="/" className="px-3 py-2 font-semibold rounded-lg hover:text-blue-400 hover:bg-white/10 active:bg-white/20 transition-all">Home</Link>
              </li>
              <li>
                <Link to="/store" className="px-3 py-2 font-semibold rounded-lg hover:text-blue-400 hover:bg-white/10 active:bg-white/20 transition-all">Store</Link>
              </li>
              <li>
                <Link to="/product" className="px-3 py-2 font-semibold rounded-lg hover:text-blue-400 hover:bg-white/10 active:bg-white/20 transition-all">Product</Link>
              </li>
              <li>
                <Link to="/testimonial" className="px-3 py-2 font-semibold rounded-lg hover:text-blue-400 hover:bg-white/10 active:bg-white/20 transition-all">Testimonial</Link>
              </li>
              <li>
                <Link to="/faq" className="px-3 py-2 font-semibold rounded-lg hover:text-blue-400 hover:bg-white/10 active:bg-white/20 transition-all">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Desktop User */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <div className="relative" ref={desktopRef}>
                <button
                  onClick={() => setDropdownOpenDesktop((s) => !s)}
                  className="flex items-center gap-2 px-3 py-2 bg-[#0F0F0F]/80 rounded-xl hover:bg-[#1B2C96]/20 active:bg-[#1B2C96]/50 transition-all duration-200 border border-gray-700/50"
                >
                  <FaUserCircle className="w-7 h-7" />
                </button>

                {dropdownOpenDesktop && (
                  <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-gray-700 bg-[#0B0B0B] backdrop-blur-md overflow-hidden z-50 p-2 shadow-2xl">
                    <div className="px-3 py-2">
                      <p className="mb-2 font-bold">{user?.username}</p>
                      <p className="text-xs text-gray-400">{user?.email}</p>
                    </div>

                    <hr className="my-2 border-gray-700/70" />

                    <Link to="/dashboard" className="block w-full px-3 py-2 text-gray-300 rounded-lg bg-[#1B1B1B] hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all font-medium text-sm mb-1">Dashboard</Link>
                    <Link to="/settings" className="block w-full px-3 py-2 text-gray-300 rounded-lg bg-[#1B1B1B] hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all font-medium text-sm mb-1">Account Settings</Link>
                    <Link to="/store" className="block w-full px-3 py-2 text-gray-300 rounded-lg bg-[#1B1B1B] hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all font-medium text-sm mb-1">Create Team</Link>
                    {user?.rank === 1 && (
                      <Link
                        to="/admin"
                        className="w-full flex items-center justify-between px-3 py-2 text-gray-300 rounded-lg bg-[#1B1B1B] hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all font-medium text-sm mb-1"
                      >
                        <span>Admin Panel</span>
                        <MdAdminPanelSettings className="text-lg" />
                      </Link>
                    )}
                    <button onClick={handleLogout} className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-red-400 rounded-lg hover:bg-red-500/10 active:bg-red-500 transition-all mt-2">
                      <span>Logout</span>
                      <IoLogOut className="text-lg" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="mx-3 font-semibold text-white">Login</Link>
                <Link to="/register" className="mx-3 py-2 px-4 bg-[#1B2C96] rounded-xl text-white font-semibold hover:bg-blue-500 active:bg-blue-700 transition-all">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`${toggle ? 'block' : 'hidden'} md:hidden`}>
          <ul className="flex flex-col gap-2 text-white pb-4 px-5">
            <li><Link to="/" className="block px-3 py-2 rounded-lg font-semibold hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all">Home</Link></li>
            <li><Link to="/store" className="block px-3 py-2 rounded-lg font-semibold hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all">Store</Link></li>
            <li><Link to="/feature" className="block px-3 py-2 rounded-lg font-semibold hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all">Feature</Link></li>
            <li><Link to="/product" className="block px-3 py-2 rounded-lg font-semibold hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all">Product</Link></li>
            <li><Link to="/testimonial" className="block px-3 py-2 rounded-lg font-semibold hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all">Testimonial</Link></li>
            <li><Link to="/faq" className="block px-3 py-2 rounded-lg font-semibold hover:bg-[#1B2C96]/50 active:bg-[#1B2C96] transition-all">FAQ</Link></li>
          </ul>
        </div>
      </div>
    </nav>

  );
}
