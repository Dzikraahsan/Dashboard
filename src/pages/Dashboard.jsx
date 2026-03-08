import DashboardLayout from "../components/layout/DashboardLayout";
import { FaUsers, FaDollarSign, FaShoppingCart, FaChartLine } from "react-icons/fa";

const Dashboard = () => {
  return (
    <DashboardLayout>

      {/* TITLE */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-2xl lg:text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-gray-500 dark:text-gray-300 text-sm md:text-base lg:text-lg">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <div className="bg-blue-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">Users</p>
            <h2 className="text-2xl md:text-xl lg:text-2xl organetto-700">1,245</h2>
          </div>
          <FaUsers size={25} />
        </div>

        <div className="bg-purple-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">Revenue</p>
            <h2 className="text-2xl md:text-xl lg:text-2xl organetto-700">$12,340</h2>
          </div>
          <FaDollarSign size={25} />
        </div>

        <div className="bg-green-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">Orders</p>
            <h2 className="text-2xl md:text-xl lg:text-2xl organetto-700">320</h2>
          </div>
          <FaShoppingCart size={25} />
        </div>

        <div className="bg-orange-500 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">Growth</p>
            <h2 className="text-2xl md:text-xl lg:text-2xl organetto-700">+12%</h2>
          </div>
          <FaChartLine size={25} />
        </div>

      </div>

      {/* CHART + ACTIVITY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 dark:text-[#212327]">

        {/* CHART */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">
            Revenue Overview
          </h2>

          <div className="h-60 flex items-center justify-center text-gray-400">
            Chart placeholder
          </div>
        </div>

        {/* ACTIVITY */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">
            Recent Activity
          </h2>

          <ul className="space-y-3 text-[12px] md:text-sm lg:text-base">

            <li className="flex justify-between">
              <span>User John registered</span>
              <span className="text-gray-400">2m ago</span>
            </li>

            <li className="flex justify-between">
              <span>New order placed</span>
              <span className="text-gray-400">10m ago</span>
            </li>

            <li className="flex justify-between">
              <span>Payment received</span>
              <span className="text-gray-400">30m ago</span>
            </li>

            <li className="flex justify-between">
              <span>New user signup</span>
              <span className="text-gray-400">1h ago</span>
            </li>

          </ul>

        </div>

      </div>

      {/* RECENT USERS TABLE */}
      <div className="bg-white p-6 mb-2 rounded-lg shadow dark:text-[#212327]">

        <h2 className="text-lg font-semibold mb-4">
          Recent Users
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="border-b text-sm md:text-base lg:text-base">
              <tr>
                <th className="py-3">Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody className="text-[12px] sm:text-sm lg:text-base">

              <tr className="border-b">
                <td className="py-3">John Doe</td>
                <td>john@example.com</td>
                <td>Admin</td>
                <td className="text-green-600 font-medium">Active</td>
              </tr>

              <tr className="border-b">
                <td className="py-3">Jane Smith</td>
                <td>jane@example.com</td>
                <td>User</td>
                <td className="text-green-600 font-medium">Active</td>
              </tr>

              <tr>
                <td className="py-3">Michael Lee</td>
                <td>michael@example.com</td>
                <td>User</td>
                <td className="text-yellow-500 font-medium">Pending</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;