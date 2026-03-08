import { Link } from "react-router-dom";
import { FaHome, FaUser, FaChartBar, FaCog, FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

const Sidebar = ({ sidebarOpen }) => {

  const { darkMode, toggleTheme } = useTheme();

  return (
    <div
        className={`fixed top-0 left-0 h-full w-64 bg-[#212320] text-white z-50
        transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 transition-transform duration-300`}
    >

      <div className="p-4 text-xl font-bold text-center border-b border-gray-100/70">
        MyDashboard
      </div>

      <ul className="mt-6">

        <li>
          <Link
            to="/"
            className="px-6 py-3 hover:bg-[#eaebed]/25 flex items-center gap-3"
          >
            <FaHome />
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/users"
            className="px-6 py-3 hover:bg-[#eaebed]/25 flex items-center gap-3"
          >
            <FaUser />
            Users
          </Link>
        </li>

        <li>
          <Link
            to="/reports"
            className="px-6 py-3 hover:bg-[#eaebed]/25 flex items-center gap-3"
          >
            <FaChartBar />
            Reports
          </Link>
        </li>

        <li>
          <Link
            to="/settings"
            className="px-6 py-3 hover:bg-[#eaebed]/25 flex items-center gap-3"
          >
            <FaCog />
            Settings
          </Link>
        </li>

      </ul>

      {/* DARK MODE SWITCH */}
      <div className="absolute bottom-6 w-full px-6">

        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between bg-[#212320]/50 hover:bg-[#212320] px-4 py-2 rounded-lg
          transition-colors border border-[#eaebed]/70"
        >
          <span className="flex items-center gap-2">

            {darkMode ? <FaSun /> : <FaMoon />}

            {darkMode ? "Light Mode" : "Dark Mode"}

          </span>

        </button>

      </div>

    </div>
  );
};

export default Sidebar;