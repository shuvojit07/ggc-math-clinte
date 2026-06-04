import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import StudentLayout from "../layouts/StudentLayout";
import AdminLayout from "../layouts/AdminLayout";

import Home from "../pages/Home/Home";
import Gallery from "../pages/Gallery/Gallery";
import Teachers from "../pages/Teachers/Teachers";
import Contact from "../pages/Contact/Contact";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";

import StudentDashboard from "../dashboard/student/StudentDashboard";
import Profile from "../dashboard/student/profile/Profile";
import Notices from "../dashboard/student/notices/Notices";
import Messages from "../dashboard/student/messages/Messages";



import AdminDashboard from "../dashboard/admin/AdminDashboard";
import Students from "../dashboard/admin/Students";
import AdminNotices from "../dashboard/admin/Notices";
import AddNotice from "../dashboard/admin/AddNotice";
import GalleryManage from "../dashboard/admin/GalleryManage";
import ContactMessages from "../dashboard/admin/ContactMessages";
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },

      {
        path: "gallery",
        element: (
          <PrivateRoute>
            <Gallery />
          </PrivateRoute>
        ),
      },

      {
        path: "teachers",
        element: (
          <PrivateRoute>
            <Teachers />
          </PrivateRoute>
        ),
      },

      {
        path: "contact",
        element: (
          <PrivateRoute>
            <Contact />
          </PrivateRoute>
        ),
      },

      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },

  {
    path: "/dashboard/student",
    element: (
      <PrivateRoute>
        <StudentLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <StudentDashboard /> },
      { path: "profile", element: <Profile /> },
      { path: "notices", element: <Notices /> },
      { path: "messages", element: <Messages /> },
      
    ],
  },

  {
    path: "/dashboard/admin",
    element: (
      <PrivateRoute>
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "students", element: <Students /> },
      { path: "notices", element: <AdminNotices /> },
      { path: "add-notice", element: <AddNotice /> },
      { path: "gallery-manage", element: <GalleryManage /> },
      { path: "contact-messages", element: <ContactMessages /> },
    ],
  },
]);

export default router;