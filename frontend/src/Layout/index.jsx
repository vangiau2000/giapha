import { Outlet, NavLink } from "react-router-dom";

function Layout() {
  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 text-xl font-semibold shadow-md">
        🌳 Gia phả Family App
      </div>

      {/* Main */}
      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 shadow-md p-5">
          <h2 className="text-lg font-bold text-gray-700 mb-6">Menu</h2>
          <NavLink
            to={"/users"}
            className={({ isActive }) =>
              `block px-4 py-3 mb-3 rounded-lg font-medium transition ${
                isActive
                  ? "bg-blue-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              }`
            }
          >
            ➕ Thêm người vào Gia phả
          </NavLink>
          <NavLink
            to={"/genelogy"}
            className={({ isActive }) =>
              `block px-4 py-3 mb-3 rounded-lg font-medium transition ${
                isActive
                  ? "bg-indigo-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
              }`
            }
          >
            👀 Xem gia phả
          </NavLink>
          <NavLink
            to={"/add"}
            className={({ isActive }) =>
              `block px-4 py-3 mb-3 rounded-lg font-medium transition ${
                isActive
                  ? "bg-indigo-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
              }`
            }
          >
            Thêm mới
          </NavLink>
          
        </div>
        

        {/* Content */}
        <div className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            <Outlet />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-gray-300 text-center py-3 text-sm">
        © 2025 Gia phả App - All rights reserved.
      </div>
    </>
  );
}
export default Layout;
