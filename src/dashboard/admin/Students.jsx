import { useEffect, useState } from "react";
import axios from "axios";

export default function Students() {
  const [activeTab, setActiveTab] = useState("students"); // "students" or "admins"

  const [students, setStudents] = useState([]);
  const [admins, setAdmins] = useState([]);

  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  // Load both students and admins
  const loadData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/users");

      const allUsers = res.data;

      const studentsOnly = allUsers.filter((user) => user.role === "student");
      const adminsOnly = allUsers.filter((user) => user.role === "admin");

      setStudents(studentsOnly);
      setAdmins(adminsOnly);

      // Set initial filtered data based on active tab
      setFilteredData(activeTab === "students" ? studentsOnly : adminsOnly);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Search
  const handleSearch = (value) => {
    setSearch(value);

    const dataToFilter = activeTab === "students" ? students : admins;

    const result = dataToFilter.filter((user) =>
      [user?.name, user?.registration, user?.email].some((field) =>
        field?.toLowerCase().includes(value.toLowerCase())
      )
    );

    setFilteredData(result);
  };

  // Handle Tab Change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearch(""); // Clear search when switching tabs
    setFilteredData(tab === "students" ? students : admins);
  };

  // Handle Actions
  const handleAction = async (id, action, message, endpoint) => {
    if (!window.confirm(message)) return;

    try {
      await axios.patch(`http://localhost:5000/users/${endpoint}/${id}`);
      alert(`Success! ${action}`);
      loadData(); // Refresh both lists
    } catch (error) {
      console.error(error);
      alert("Action failed. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 text-white rounded-3xl p-8 shadow-xl mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">User Management</h1>
            <p className="mt-2 text-blue-100 text-lg">
              Manage Students and Admins
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl text-center md:text-right">
            <p className="text-sm opacity-75">
              Total {activeTab === "students" ? "Students" : "Admins"}
            </p>
            <p className="text-3xl font-semibold">
              {filteredData.length}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-base-300">
        <button
          onClick={() => handleTabChange("students")}
          className={`px-8 py-3 rounded-t-2xl font-semibold transition-all ${
            activeTab === "students"
              ? "bg-base-100 shadow-sm border border-b-0 border-base-300"
              : "hover:bg-base-200"
          }`}
        >
          Students
        </button>
        <button
          onClick={() => handleTabChange("admins")}
          className={`px-8 py-3 rounded-t-2xl font-semibold transition-all ${
            activeTab === "admins"
              ? "bg-base-100 shadow-sm border border-b-0 border-base-300"
              : "hover:bg-base-200"
          }`}
        >
          Admins
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <input
            type="text"
            placeholder={`Search by name, registration or email...`}
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="input input-bordered w-full pl-12 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-base-100 rounded-3xl shadow-xl border border-base-200 overflow-hidden">
        {filteredData.length === 0 ? (
          <div className="text-center py-24">
            <div className="mx-auto w-20 h-20 bg-base-200 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">
                {activeTab === "students" ? "👥" : "👨‍💼"}
              </span>
            </div>
            <h3 className="text-2xl font-semibold text-base-content">
              No {activeTab === "students" ? "Students" : "Admins"} Found
            </h3>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr className="bg-base-200 text-base-content/70">
                  <th className="py-4">#</th>
                  <th>User</th>
                  <th>Registration</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((user, index) => (
                  <tr
                    key={user._id}
                    className="hover:bg-base-50 transition-all duration-200 border-b border-base-200 last:border-none"
                  >
                    <td className="font-medium text-base-content/60">{index + 1}</td>

                    <td>
                      <div className="flex items-center gap-4">
                        {user?.photoURL ? (
                          <img
                            src={user.photoURL}
                            alt={user.name}
                            className="w-5 h-5 rounded-2xl object-cover ring-2 ring-offset-2 ring-base-200"
                          />
                        ) : (
                          <div className="w-5 h-5 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl">
                            {user?.name?.charAt(0)?.toUpperCase() || "?"}
                          </div>
                        )}

                        <div>
                          <h4 className="font-semibold text-base-content">{user.name}</h4>
                          <p className="text-xs text-base-content/50">
                            {activeTab === "students" ? "Student" : "Admin"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="font-medium">{user.registration || "—"}</td>
                    <td>{user.department || "—"}</td>
                    <td className="text-sm">{user.email}</td>

                    <td>
                      <span
                        className={`badge font-medium px-4 py-1.5 text-sm ${
                          user.status === "active"
                            ? "badge-success"
                            : user.status === "suspended"
                            ? "badge-warning"
                            : "badge-error"
                        }`}
                      >
                        {user.status?.toUpperCase() || "ACTIVE"}
                      </span>
                    </td>

                    <td>
                      <div className="flex items-center justify-center gap-2">
                        {activeTab === "students" ? (
                          <>
                            <button
                              onClick={() =>
                                handleAction(
                                  user._id,
                                  "promoted to Admin",
                                  "Make this student an Admin?",
                                  "make-admin"
                                )
                              }
                              className="btn btn-sm btn-primary hover:scale-105 transition-transform"
                            >
                              Make Admin
                            </button>

                            <button
                              onClick={() =>
                                handleAction(
                                  user._id,
                                  "suspended",
                                  "Suspend this student?",
                                  "suspend"
                                )
                              }
                              className="btn btn-sm btn-warning hover:scale-105 transition-transform"
                            >
                              Suspend
                            </button>

                            <button
                              onClick={() =>
                                handleAction(
                                  user._id,
                                  "banned",
                                  "Ban this student permanently?",
                                  "ban"
                                )
                              }
                              className="btn btn-sm btn-error hover:scale-105 transition-transform"
                            >
                              Ban
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() =>
                              handleAction(
                                user._id,
                                "demoted to Student",
                                "Demote this admin back to Student?",
                                "make-student"
                              )
                            }
                            className="btn btn-sm btn-warning hover:scale-105 transition-transform"
                          >
                            Demote to Student
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}