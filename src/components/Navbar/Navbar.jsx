import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaChevronDown,
  FaTachometerAlt,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setShowMenu(false);
    navigate("/login");
  };

  const dashboardLink =
    user?.role === "admin"
      ? "/dashboard/admin"
      : "/dashboard/student";

  return (
    <nav className="bg-gradient-to-r from-purple-900 via-purple-800 to-violet-700 text-white shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="group">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide">
            Mathematics Department
          </h1>

          <p className="text-xs text-purple-200 group-hover:text-white transition">
            Gopalganj Govt. College, Gopalganj
          </p>
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="font-medium hover:text-purple-200 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/gallery"
            className="font-medium hover:text-purple-200 transition duration-300"
          >
            Gallery
          </Link>

          <Link
            to="/teachers"
            className="font-medium hover:text-purple-200 transition duration-300"
          >
            Teachers
          </Link>

          <Link
            to="/contact"
            className="font-medium hover:text-purple-200 transition duration-300"
          >
            Contact
          </Link>

          {!user ? (
            <Link
              to="/login"
              className="bg-white text-purple-800 px-5 py-2.5 rounded-xl font-semibold shadow-md hover:bg-purple-100 transition duration-300"
            >
              Login
            </Link>
          ) : (
            <div className="relative">
              {/* Profile Button */}
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-3 bg-white text-purple-800 px-3 py-2 rounded-xl font-semibold shadow-md hover:bg-purple-100 transition duration-300"
              >
                <img
                  src={
                    user?.photoURL ||
                    "https://ui-avatars.com/api/?name=User"
                  }
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover border-2 border-purple-300"
                />

               

                <FaChevronDown
                  size={12}
                  className={`transition-transform duration-300 ${
                    showMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown */}
              {showMenu && (
                <div className="absolute right-0 mt-3 w-80 bg-white text-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-purple-100 z-50">
                  {/* User Info */}
                  <div className="px-5 py-5 border-b bg-purple-50">
                    <div className="flex items-center gap-4">
                      <img
                        src={
                          user?.photoURL ||
                          "https://ui-avatars.com/api/?name=User"
                        }
                        alt="Profile"
                        className="w-16 h-16 rounded-full object-cover border-2 border-purple-300"
                      />

                      <div>
                        <h3 className="font-bold text-lg">
                          {user.name}
                        </h3>

                        <p className="text-sm text-gray-500 break-all">
                          {user.email}
                        </p>

                        <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-purple-100 text-purple-700 font-semibold">
                          {user.role === "admin"
                            ? "Administrator"
                            : "Student"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dashboard */}
                  <Link
                    to={dashboardLink}
                    onClick={() => setShowMenu(false)}
                    className="flex items-center gap-3 px-5 py-4 hover:bg-purple-50 transition duration-300"
                  >
                    <FaTachometerAlt className="text-purple-700" />
                    Dashboard
                  </Link>

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-5 py-4 text-red-600 hover:bg-red-50 transition duration-300"
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}