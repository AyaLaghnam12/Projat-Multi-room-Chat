/*import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, User, Settings, MessageCircle } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/", icon: <Home size={20} /> },
    { name: "Profile", path: "/profile", icon: <User size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
    { name: "Rooms", path: "/rooms", icon: <MessageCircle size={20} /> },
  ];

  return (
    <nav className="bg-gradient-to-r from-purple-500 to-indigo-500 shadow-lg p-4 fixed top-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center">
      
        <Link
          to="/"
          className="text-white text-3xl font-bold tracking-wide animate-pulse"
        >
          Chat<span className="text-yellow-300">App</span>
        </Link>

        <button
          className="lg:hidden text-white focus:outline-none transition-transform transform hover:scale-110"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

       
        <ul
          className={`lg:flex lg:items-center gap-8 absolute lg:static top-16 left-0 w-full bg-white lg:bg-transparent shadow-xl lg:shadow-none transition-all duration-300 ${
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full lg:opacity-100 lg:translate-y-0"
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.path} className="text-center lg:text-left">
              <Link
                to={link.path}
                className={`flex items-center gap-2 text-gray-800 lg:text-white py-3 px-6 rounded-lg transition-all duration-300 relative group ${
                  location.pathname === link.path ? "bg-indigo-600 text-white shadow-md" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.icon}
                <span className="relative z-10">{link.name}</span>

              
                <span className="absolute inset-0 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg blur-md"></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar; */
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, User, Settings, MessageCircle, LogOut } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore"; // Import useAuthStore
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { authUser, logout } = useAuthStore(); // Destructure logout from useAuthStore
  const navigate = useNavigate(); // For redirecting after logout

  const navLinks = [
    { name: "Home", path: "/", icon: <Home size={20} /> },
    { name: "Profile", path: "/profile", icon: <User size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
    { name: "Rooms", path: "/rooms", icon: <MessageCircle size={20} /> },
  ];

  const handleLogout = async () => {
    await logout(); // Call logout function
    navigate("/login"); // Redirect to login page after logout
  };

  return (
    <nav className="bg-gradient-to-r from-purple-500 to-indigo-500 shadow-lg p-4 fixed top-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link
          to="/"
          className="text-white text-3xl font-bold tracking-wide animate-pulse"
        >
          Chat<span className="text-yellow-300">App</span>
        </Link>

        <button
          className="lg:hidden text-white focus:outline-none transition-transform transform hover:scale-110"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <ul
          className={`lg:flex lg:items-center gap-8 absolute lg:static top-16 left-0 w-full bg-white lg:bg-transparent shadow-xl lg:shadow-none transition-all duration-300 ${
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full lg:opacity-100 lg:translate-y-0"
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.path} className="text-center lg:text-left">
              <Link
                to={link.path}
                className={`flex items-center gap-2 text-gray-800 lg:text-white py-3 px-6 rounded-lg transition-all duration-300 relative group ${
                  location.pathname === link.path ? "bg-indigo-600 text-white shadow-md" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.icon}
                <span className="relative z-10">{link.name}</span>
                <span className="absolute inset-0 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg blur-md"></span>
              </Link>
            </li>
          ))}

          {/* Logout Button */}
          {authUser && (
            <li>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-800 lg:text-white py-3 px-6 rounded-lg transition-all duration-300"
              >
                <LogOut size={20} />
                <span className="relative z-10">Logout</span>
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
