import { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../../hooks/useAuth";

import {
  FaUserGraduate,
  FaUniversity,
  FaClipboardList,
  FaCheckCircle,
  FaBell,
  FaBook,
  FaUserEdit,
  FaCalendarAlt,
} from "react-icons/fa";

export default function StudentDashboard() {
  const { user } = useAuth();

  const [student, setStudent] = useState(null);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      Promise.all([
        axios.get(`http://localhost:5000/users/${user.email}`),
        axios.get(`http://localhost:5000/notices`),
      ])
        .then(([studentRes, noticeRes]) => {
          setStudent(studentRes.data);

          setNotices(
            noticeRes.data
              ?.sort(
                (a, b) =>
                  new Date(b.createdAt) -
                  new Date(a.createdAt)
              )
              .slice(0, 5)
          );
        })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50">
        <span className="loading loading-spinner loading-lg text-purple-600"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Welcome Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-700 via-violet-600 to-fuchsia-600 rounded-3xl shadow-2xl p-8 text-white mb-8">

          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-6">

            <div>
              <h1 className="text-4xl font-bold">
                Welcome Back,
              </h1>

              <h2 className="text-3xl mt-2 font-semibold">
                {student?.name}
              </h2>

              <p className="mt-3 text-white/80">
                Student Portal Dashboard
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl px-8 py-5 text-center">
              <p className="text-sm text-white/80">
                Registration
              </p>

              <h3 className="text-3xl font-bold">
                {student?.registration || "N/A"}
              </h3>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-purple-100 hover:-translate-y-2 transition-all duration-300">
            <FaClipboardList className="text-4xl text-blue-600 mb-4" />

            <h3 className="text-gray-500">
              Registration
            </h3>

            <p className="text-2xl font-bold mt-2">
              {student?.registration || "N/A"}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-purple-100 hover:-translate-y-2 transition-all duration-300">
            <FaUniversity className="text-4xl text-green-600 mb-4" />

            <h3 className="text-gray-500">
              Session
            </h3>

            <p className="text-2xl font-bold mt-2">
              {student?.session || "N/A"}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-purple-100 hover:-translate-y-2 transition-all duration-300">
            <FaUserGraduate className="text-4xl text-purple-600 mb-4" />

            <h3 className="text-gray-500">
              Department
            </h3>

            <p className="text-2xl font-bold mt-2">
              {student?.department || "N/A"}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-purple-100 hover:-translate-y-2 transition-all duration-300">
            <FaCheckCircle className="text-4xl text-emerald-600 mb-4" />

            <h3 className="text-gray-500">
              Status
            </h3>

            <span className="inline-flex mt-2 px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
              {student?.status || "Active"}
            </span>
          </div>

        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Profile Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-purple-100 overflow-hidden">

            <div className="bg-gradient-to-r from-purple-600 to-violet-600 h-28"></div>

            <div className="px-6 pb-6 -mt-14">

              {student?.photoURL ? (
                <img
                  src={student.photoURL}
                  alt={student.name}
                  className="w-28 h-28 rounded-full border-4 border-white object-cover shadow-lg"
                />
              ) : (
                <div className="w-28 h-28 rounded-full border-4 border-white bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                  {student?.name?.charAt(0)}
                </div>
              )}

              <div className="mt-4">
                <h2 className="text-2xl font-bold">
                  {student?.name}
                </h2>

                <p className="text-gray-500">
                  {student?.email}
                </p>

                <span className="inline-flex mt-3 px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium">
                  {student?.status}
                </span>
              </div>

              <div className="mt-6 space-y-4">

                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">
                    Phone
                  </span>
                  <span>
                    {student?.phone || "N/A"}
                  </span>
                </div>

                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">
                    Department
                  </span>
                  <span>
                    {student?.department || "N/A"}
                  </span>
                </div>

                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">
                    Session
                  </span>
                  <span>
                    {student?.session || "N/A"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Registration
                  </span>
                  <span>
                    {student?.registration || "N/A"}
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="lg:col-span-2 space-y-6">

            {/* Quick Actions */}
            <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6">

              <h2 className="text-2xl font-bold mb-6">
                Quick Actions
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-2xl p-4 flex flex-col items-center gap-2 transition">
                  <FaBell size={24} />
                  Notices
                </button>

                <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-4 flex flex-col items-center gap-2 transition">
                  <FaBook size={24} />
                  Results
                </button>

                <button className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-4 flex flex-col items-center gap-2 transition">
                  <FaCalendarAlt size={24} />
                  Attendance
                </button>

                <button className="bg-orange-600 hover:bg-orange-700 text-white rounded-2xl p-4 flex flex-col items-center gap-2 transition">
                  <FaUserEdit size={24} />
                  Profile
                </button>

              </div>
            </div>

            {/* Recent Notices */}
            <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6">

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  Recent Notices
                </h2>

                <span className="badge bg-purple-100 text-purple-700 border-none">
                  {notices.length} Notices
                </span>
              </div>

              <div className="space-y-4">

                {notices.length > 0 ? (
                  notices.map((notice) => (
                    <div
                      key={notice._id}
                      className="border-l-4 border-purple-600 bg-purple-50 rounded-xl p-4 hover:shadow-md transition"
                    >
                      <h3 className="font-semibold text-gray-800">
                        {notice.title}
                      </h3>

                      <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                        {notice.description}
                      </p>

                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(
                          notice.createdAt
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No Notices Available
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}