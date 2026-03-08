import DashboardLayout from "../components/layout/DashboardLayout";
import { FaUsers, FaUserCheck, FaUserPlus, FaUserShield } from "react-icons/fa";

const Users = () => {
  return (
    <DashboardLayout>

      {/* PAGE TITLE */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-2xl lg:text-3xl font-bold">Users Management</h1>
        <p className="text-gray-500 dark:text-gray-300 text-sm md:text-base lg:text-lg">
          Manage and monitor all registered users.
        </p>
      </div>

      {/* USER STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <div className="bg-indigo-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">Total Users</p>
            <h2 className="text-2xl organetto-700">1,245</h2>
          </div>
          <FaUsers size={28} />
        </div>

        <div className="bg-emerald-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">Active Users</p>
            <h2 className="text-2xl organetto-700">1,120</h2>
          </div>
          <FaUserCheck size={28} />
        </div>

        <div className="bg-sky-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">New Users</p>
            <h2 className="text-2xl organetto-700">45</h2>
          </div>
          <FaUserPlus size={28} />
        </div>

        <div className="bg-rose-500 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">Admins</p>
            <h2 className="text-2xl organetto-700">6</h2>
          </div>
          <FaUserShield size={28} />
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

      {/* ROLE DISTRIBUTION */}
      <div className="lg:col-span-2 bg-white dark:text-[#212320] p-6 rounded-lg shadow">

          <h2 className="text-lg font-semibold mb-4">
              User Roles Overview
          </h2>

          <div className="grid grid-cols-3 gap-4">

          <div className="bg-indigo-50 p-4 rounded-lg text-center">
              <p className="text-sm text-gray-500">Admins</p>
              <h3 className="text-xl organetto-700 text-indigo-600">6</h3>
          </div>

          <div className="bg-sky-50 p-4 rounded-lg text-center">
              <p className="text-sm text-gray-500">Editors</p>
              <h3 className="text-xl organetto-700 text-sky-600">12</h3>
          </div>

          <div className="bg-emerald-50 p-4 rounded-lg text-center">
              <p className="text-sm text-gray-500">Users</p>
              <h3 className="text-xl organetto-700 text-emerald-600">1227</h3>
          </div>

          </div>

      </div>

      {/* LATEST REGISTERED USERS */}
      <div className="bg-white dark:text-[#212320] p-6 rounded-lg shadow">

          <h2 className="text-lg font-semibold mb-4">
          Latest Registered
          </h2>

          <ul className="space-y-4">

          <li className="flex items-center gap-3 text-sm md:text-base lg:text-base">

              <img
              src="https://i.pravatar.cc/40?img=1"
              className="w-10 h-10 rounded-full"
              />

              <div>
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-gray-400">2 minutes ago</p>
              </div>

          </li>

          <li className="flex items-center gap-3">

              <img
              src="https://i.pravatar.cc/40?img=2"
              className="w-10 h-10 rounded-full"
              />

              <div>
              <p className="text-sm font-medium">Jane Smith</p>
              <p className="text-xs text-gray-400">10 minutes ago</p>
              </div>

          </li>

          <li className="flex items-center gap-3">

              <img
              src="https://i.pravatar.cc/40?img=3"
              className="w-10 h-10 rounded-full"
              />

              <div>
              <p className="text-sm font-medium">Michael Lee</p>
              <p className="text-xs text-gray-400">30 minutes ago</p>
              </div>

          </li>

          </ul>

      </div>

    </div>

    </DashboardLayout>
  );
};

export default Users;