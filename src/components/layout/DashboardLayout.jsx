import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { useTheme } from "../../context/ThemeContext";

const DashboardLayout = ({ children }) => {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { darkMode } = useTheme();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="flex">

      <Sidebar sidebarOpen={sidebarOpen} />

      {sidebarOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 lg:hidden z-40"
        />
      )}

      <div
        className={`lg:ml-64 w-full min-h-screen flex flex-col transition-colors duration-200
        ${darkMode ? "bg-[#212320] text-[#f5f5f5]" : "bg-[#f5f5f5] text-[#212320]"}`}
      >

        <Navbar toggleSidebar={toggleSidebar} />

        {/* PAGE ANIMATION */}
        <motion.div
            key={window.location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="p-6 flex-grow"
        >
            {children}
        </motion.div>

        <Footer />

      </div>

    </div>
  );
};

export default DashboardLayout;