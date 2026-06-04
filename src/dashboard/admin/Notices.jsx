import { useEffect, useState } from "react";
import axios from "axios";
import {
  Bell,
  CalendarDays,
  Trash2,
  FileText,
} from "lucide-react";

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/notices"
      );

      setNotices(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this notice?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      await axios.delete(
        `http://localhost:5000/notices/${id}`
      );

      setNotices((prev) =>
        prev.filter((notice) => notice._id !== id)
      );

      alert("Notice Deleted Successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to delete notice");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50">
        <span className="loading loading-spinner loading-lg text-purple-600"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50 p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 via-violet-600 to-fuchsia-600 rounded-3xl p-8 shadow-2xl text-white mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
              <Bell size={38} />
            </div>

            <div>
              <h1 className="text-4xl font-bold">
                Notice Management
              </h1>

              <p className="text-white/80 mt-2">
                Manage campus notices and announcements
              </p>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl px-8 py-5 text-center">
            <p className="text-sm text-white/80">
              Total Notices
            </p>

            <h3 className="text-4xl font-bold">
              {notices.length}
            </h3>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {notices.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-16 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-purple-100 flex items-center justify-center text-4xl mb-5">
            📢
          </div>

          <h2 className="text-3xl font-bold text-gray-800">
            No Notices Found
          </h2>

          <p className="text-gray-500 mt-3">
            Create your first notice to get started.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-2xl border border-purple-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr className="bg-gradient-to-r from-purple-600 to-violet-600 text-white">
                  <th className="text-center w-16">#</th>
                  <th>Notice Details</th>
                  <th className="text-center w-40">
                    Preview
                  </th>
                  <th className="text-center w-44">
                    Date
                  </th>
                  <th className="text-center w-40">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {notices.map((notice, index) => (
                  <tr
                    key={notice._id}
                    className="hover:bg-purple-50 transition-all duration-300"
                  >
                    {/* Index */}
                    <td className="text-center align-middle">
                      <span className="font-bold text-purple-700 text-lg">
                        {index + 1}
                      </span>
                    </td>

                    {/* Notice Details */}
                    <td className="align-middle">
                      <div className="space-y-3 max-w-lg">
                        <h3 className="font-bold text-lg text-gray-800 line-clamp-2">
                          {notice.title}
                        </h3>

                        <p className="text-gray-500 text-sm line-clamp-3 ">
                          {notice.description}
                        </p>

                        {notice.category && (
                          <div className="badge bg-purple-100 text-purple-700 px-3 py-1 font-medium">
                            {notice.category}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Preview */}
                    <td className="text-center align-middle">
                      {notice.fileType?.startsWith(
                        "image/"
                      ) && notice.fileData ? (
                        <img
                          src={notice.fileData}
                          alt={notice.title}
                          className="w-24 h-24 rounded-2xl object-cover border-2 border-purple-200 shadow mx-auto "
                        />
                      ) : notice.fileType ===
                          "application/pdf" &&
                        notice.fileData ? (
                        <a
                          href={notice.fileData}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-sm bg-purple-600 hover:bg-purple-700 text-white flex items-center gap-2 border-none mx-auto px-4 py-2 rounded-xl"
                        >
                          <FileText size={16} />
                          PDF
                        </a>
                      ) : (
                        <span className="text-gray-400">
                          No File
                        </span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="text-center align-middle">
                      <div className="flex items-center justify-center gap-2 text-gray-600">
                        <CalendarDays size={16} />

                        {notice.createdAt
                          ? new Date(
                              notice.createdAt
                            ).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )
                          : "N/A"}
                      </div>
                    </td>

                    {/* Action */}
                    <td className="text-center align-middle">
                      <button
                        onClick={() =>
                          handleDelete(notice._id)
                        }
                        disabled={
                          deletingId === notice._id
                        }
                        className="btn btn-sm bg-red-500 hover:bg-red-600 text-white    flex items-center gap-2 border-none mx-auto px-4 py-2 rounded-xl disabled:bg-red-300 disabled:hover:bg-red-300"
                      >
                        <Trash2 size={16} />

                        {deletingId === notice._id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}