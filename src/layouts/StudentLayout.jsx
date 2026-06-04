import { Outlet, NavLink } from "react-router-dom";
import {
  FaHome,
  FaUserGraduate,
  FaClipboardList,
  FaComments,
 

  FaArrowLeft,
} from "react-icons/fa";

export default function StudentLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-72 bg-purple-900 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">
          Student Panel
        </h2>

        <div className="space-y-3 flex-1">
          <NavLink
            to="/dashboard/student"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaHome />
            Dashboard
          </NavLink>

          <NavLink
            to="/dashboard/student/profile"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaUserGraduate />
            Profile
          </NavLink>

          <NavLink
            to="/dashboard/student/notices"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaClipboardList />
            Notices
          </NavLink>

          <NavLink
            to="/dashboard/student/messages"
            className="flex items-center gap-3 p-3 rounded hover:bg-slate-700"
          >
            <FaComments />
            Messages
          </NavLink>

        

          
        </div>

        {/* Home Button */}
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

      {/* Main Content */}
      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
}