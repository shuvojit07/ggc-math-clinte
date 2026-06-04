import { NavLink, Outlet } from "react-router-dom";
import useRole from "../hooks/useRole";

const DashboardLayout = () => {
  const { role } = useRole();

  return (
    <div className="flex">
      <div className="w-72 min-h-screen bg-gray-900 text-white p-5">
        <h2 className="text-2xl font-bold mb-5">
          Dashboard
        </h2>

        {role === "admin" ? (
          <>
            <NavLink to="/dashboard/admin">
              Dashboard
            </NavLink>

            <br />

            <NavLink to="/dashboard/students">
              Students
            </NavLink>

            <br />

            <NavLink to="/dashboard/notices">
              Notices
            </NavLink>

            <br />

            <NavLink to="/dashboard/add-notice">
              Add Notice
            </NavLink>

            <br />

            <NavLink to="/dashboard/gallery-manage">
              Gallery
            </NavLink>

            <br />

            <NavLink to="/dashboard/teachers-manage">
              Teachers
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/dashboard/student">
              Dashboard
            </NavLink>

            <br />

            <NavLink to="/dashboard/profile">
              Profile
            </NavLink>

            <br />

            <NavLink to="/dashboard/messages">
              Messages
            </NavLink>

            <br />

            <NavLink to="/dashboard/notifications">
              Notifications
            </NavLink>

            <br />

            <NavLink to="/dashboard/settings">
              Settings
            </NavLink>
          </>
        )}
      </div>

      <div className="flex-1 p-5">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;