import { Outlet, NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaClipboardList,
  FaPlusCircle,
  FaImages,
  FaChalkboardTeacher,
  FaArrowLeft,
} from "react-icons/fa";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-72 bg-purple-900 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">
          Admin Panel
        </h2>

        <div className="space-y-3 flex-1">
          <NavLink
            to="/dashboard/admin"
            end
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaHome />
            Dashboard
          </NavLink>

          <NavLink
            to="/dashboard/admin/students"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaUsers />
            Students
          </NavLink>

          <NavLink
            to="/dashboard/admin/notices"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaClipboardList />
            Notices
          </NavLink>

          <NavLink
            to="/dashboard/admin/add-notice"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaPlusCircle />
            Add Notice
          </NavLink>

          <NavLink
            to="/dashboard/admin/gallery-manage"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaImages />
            Gallery Manage
          </NavLink>

          <NavLink
            to="/dashboard/admin/contact-messages"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaChalkboardTeacher />
            Contact Messages
          </NavLink>

         
        </div>

        {/* Back to Home */}
        <div className="pt-5 border-t border-slate-700">
          <NavLink
            to="/"
            className="flex items-center gap-3 p-3 rounded bg-purple-600 hover:bg-purple-700 transition"
          >
            <FaArrowLeft />
            Back to Home
          </NavLink>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
}