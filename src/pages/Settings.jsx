import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import DashboardLayout from "../components/layout/DashboardLayout";

const Settings = () => {

  const { darkMode, toggleTheme } = useTheme();

  return (
    <DashboardLayout>

      <div className={darkMode ? "dark" : ""}>

        <div className="mb-6">
          <h1 className="text-2xl md:text-2xl lg:text-3xl font-bold">Settings</h1>
          <p className="text-gray-500 dark:text-gray-300 text-sm md:text-base lg:text-lg">
            Manage your account preferences and application settings.
          </p>
        </div>

        {/* SETTINGS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-2">

          {/* PROFILE SETTINGS */}
          <div className="bg-white dark:bg-[#212320]/80 p-6 rounded-lg shadow border border-[#212320]/75 dark:border-[#eaebed]/75">

            <h2 className="text-lg font-semibold mb-4 dark:text-white">
              Profile Settings
            </h2>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-lg py-1 pl-3
                transition-colors duration-200
                focus:outline-none focus:ring-0 focus:border-gray-100
                dark:bg-transparent dark:border-[#eaebed]/60
                dark:text-[#eaebed]
                dark:focus:border-[#eaebed]
                placeholder:text-gray-500 dark:placeholder:text-[#eaebed]/60 placeholder:text-sm"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded-lg py-1 pl-3
                transition-colors duration-200
                focus:outline-none focus:ring-0 focus:border-gray-100
                dark:bg-transparent dark:border-[#eaebed]/60
                dark:text-[#eaebed]
                dark:focus:border-[#eaebed]
                placeholder:text-gray-500 dark:placeholder:text-[#eaebed]/60 placeholder:text-sm"
              />

              <button className="btn btn-outline-primary focus:outline-none focus:ring-0">
                Save Profile
              </button>

            </div>

          </div>

          {/* ACCOUNT PREFERENCES */}
          <div className="bg-white dark:bg-[#212320]/80 p-6 rounded-lg shadow border border-[#212320]/75 dark:border-[#eaebed]/75">

            <h2 className="text-lg font-semibold mb-4 dark:text-white">
              Account Preferences
            </h2>

            <div className="space-y-4">

              <label className="flex items-center justify-between dark:text-white">
                Email Notifications
                <input type="checkbox" />
              </label>

              <label className="flex items-center justify-between dark:text-white">
                Enable Two-Factor Auth
                <input type="checkbox" />
              </label>

            </div>

          </div>

          {/* APPEARANCE SETTINGS */}
          <div className="bg-white dark:bg-[#212320]/80 p-6 rounded-lg shadow border border-[#212320]/75 dark:border-[#eaebed]/75">

            <h2 className="text-lg font-semibold mb-4 dark:text-white">
              Appearance
            </h2>

            <button
              onClick={toggleTheme}
              className="w-2xl flex items-center justify-between bg-[#212320]/75 hover:bg-[#212320] px-3 py-2 rounded-lg
              transition-colors border border-[#eaebed]/70 text-white text-sm"
            >

              <span className="flex items-center gap-2">

                {darkMode ? <FaSun /> : <FaMoon />}

                {darkMode ? "Light Mode" : "Dark Mode"}

              </span>

            </button>

          </div>

          {/* SECURITY SETTINGS */}
          <div className="bg-white dark:bg-[#212320]/80 p-6 rounded-lg shadow border border-[#212320]/75 dark:border-[#eaebed]/75">

            <h2 className="text-lg font-semibold mb-4 dark:text-white">
              Security
            </h2>

            <div className="space-y-4">

              <input
                type="password"
                placeholder="New Password"
                className="w-full border border-gray-300 rounded-lg py-1 pl-3
                transition-colors duration-200
                focus:outline-none focus:ring-0 focus:border-gray-100
                dark:bg-transparent dark:border-[#eaebed]/60
                dark:text-[#eaebed]
                dark:focus:border-[#eaebed]
                placeholder:text-gray-400 dark:placeholder:text-[#eaebed]/60 placeholder:text-sm"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border border-gray-300 rounded-lg py-1 pl-3
                transition-colors duration-200
                focus:outline-none focus:ring-0 focus:border-gray-100
                dark:bg-transparent dark:border-[#eaebed]/60
                dark:text-[#eaebed]
                dark:focus:border-[#eaebed]
                placeholder:text-gray-400 dark:placeholder:text-[#eaebed]/60 placeholder:text-sm"
              />

              <button className="btn btn-outline-primary focus:outline-none focus:ring-0">
                Update Password
              </button>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Settings;