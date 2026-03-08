import DashboardLayout from "../components/layout/DashboardLayout";
import { FaDollarSign, FaChartLine, FaShoppingCart, FaPercentage } from "react-icons/fa";

const Reports = () => {
  return (
    <DashboardLayout>

      {/* PAGE TITLE */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-2xl lg:text-3xl font-bold">Reports & Analytics</h1>
        <p className="text-gray-500 dark:text-gray-300 text-sm md:text-base lg:text-lg">
          Overview of business performance and statistics.
        </p>
      </div>

      {/* REPORT STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <div className="bg-teal-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm">Total Revenue</p>
            <h2 className="text-2xl organetto-700">$52,430</h2>
          </div>
          <FaDollarSign size={28} />
        </div>

        <div className="bg-cyan-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm">Monthly Sales</p>
            <h2 className="text-2xl organetto-700">$8,240</h2>
          </div>
          <FaChartLine size={28} />
        </div>

        <div className="bg-amber-500 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm">Orders</p>
            <h2 className="text-2xl organetto-700">1,204</h2>
          </div>
          <FaShoppingCart size={28} />
        </div>

        <div className="bg-violet-600 text-white p-6 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="text-sm">Conversion Rate</p>
            <h2 className="text-2xl organetto-700">3.8%</h2>
          </div>
          <FaPercentage size={28} />
        </div>

      </div>

      {/* CHART + SUMMARY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* SALES CHART */}
        <div className="lg:col-span-2 bg-white dark:text-[#212320] p-6 rounded-lg shadow">

          <h2 className="text-lg font-semibold mb-4">
            Sales Performance
          </h2>

          <div className="h-60 flex items-center justify-center text-gray-400">
            Chart placeholder
          </div>

        </div>

        {/* REPORT SUMMARY */}
        <div className="bg-white dark:text-[#212320] p-6 rounded-lg shadow">

          <h2 className="text-lg font-semibold mb-4">
            Report Summary
          </h2>

          <ul className="space-y-3 text-[12px] md:text-sm lg:text-base">

            <li className="flex justify-between">
              <span>Top Product</span>
              <span className="font-medium">Premium Plan</span>
            </li>

            <li className="flex justify-between">
              <span>Best Month</span>
              <span className="font-medium">March</span>
            </li>

            <li className="flex justify-between">
              <span>Average Order</span>
              <span className="font-medium">$43</span>
            </li>

            <li className="flex justify-between">
              <span>Refund Rate</span>
              <span className="font-medium text-red-500">0.8%</span>
            </li>

          </ul>

        </div>

      </div>

      {/* RECENT TRANSACTIONS */}
      <div className="bg-white dark:text-[#212320] p-6 mb-2 rounded-lg shadow">

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-lg font-semibold">
            Recent Transactions
          </h2>

          <button className="bg-teal-600 text-white font-semibold px-4 py-2 rounded hover:bg-teal-700 text-[10px] md:text-sm lg:text-base">
            Export Report
          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="border-b text-sm md:text-base lg:text-base">
              <tr>
                <th className="py-3">Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody className="text-[12px] sm:text-sm lg:text-base">

              <tr className="border-b">
                <td className="py-3">John Doe</td>
                <td>Premium Plan</td>
                <td>$49</td>
                <td className="text-green-600 font-medium">Paid</td>
              </tr>

              <tr className="border-b">
                <td className="py-3">Jane Smith</td>
                <td>Starter Plan</td>
                <td>$19</td>
                <td className="text-green-600 font-medium">Paid</td>
              </tr>

              <tr>
                <td className="py-3">Michael Lee</td>
                <td>Business Plan</td>
                <td>$79</td>
                <td className="text-yellow-500 font-medium">Pending</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Reports;