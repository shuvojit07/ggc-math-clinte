import { useEffect, useState } from "react";
import axios from "axios";
import {
  Bell,
  CalendarDays,
  FileText,
  Download,
  Search,
  X,
} from "lucide-react";

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/notices"
      );

      setNotices(
        res.data.sort(
          (a, b) =>
            new Date(b.createdAt) -
            new Date(a.createdAt)
        )
      );
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredNotices = notices.filter(
    (notice) =>
      notice.title
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      notice.description
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      notice.category
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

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

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 via-violet-600 to-fuchsia-600 rounded-3xl p-8 shadow-2xl text-white mb-8">

          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

            <div className="flex items-center gap-4">

              <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl">
                <Bell size={38} />
              </div>

              <div>
                <h1 className="text-4xl font-bold">
                  Campus Notices
                </h1>

                <p className="text-white/80 mt-2">
                  Stay updated with the latest announcements
                </p>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl px-8 py-5 text-center">
              <p className="text-sm text-white/80">
                Total Notices
              </p>

              <h3 className="text-4xl font-bold">
                {filteredNotices.length}
              </h3>
            </div>

          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-5 mb-8">

          <div className="relative">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search notices by title, description or category..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="input input-bordered w-full pl-12 rounded-2xl"
            />

          </div>

        </div>

        {/* Empty State */}
        {filteredNotices.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-16 text-center">

            <Bell
              size={70}
              className="mx-auto text-purple-300 mb-5"
            />

            <h2 className="text-3xl font-bold text-gray-800">
              No Notices Found
            </h2>

            <p className="text-gray-500 mt-3">
              New notices will appear here.
            </p>

          </div>
        ) : (
          <div className="space-y-8">

            {filteredNotices.map((notice) => (
              <div
                key={notice._id}
                className="bg-white rounded-3xl shadow-xl border border-purple-100 overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
              >

                <div className="p-6">

                  {/* Top */}
                  <div className="flex flex-col lg:flex-row justify-between gap-4">

                    <div>

                      <h2 className="text-2xl font-bold text-gray-800">
                        {notice.title}
                      </h2>

                      <div className="flex items-center gap-2 text-gray-500 mt-3">

                        <CalendarDays size={16} />

                        <span>
                          {notice.createdAt
                            ? new Date(
                                notice.createdAt
                              ).toLocaleDateString(
                                "en-GB",
                                {
                                  day: "2-digit",
                                  month: "long",
                                  year: "numeric",
                                }
                              )
                            : "N/A"}
                        </span>

                      </div>

                    </div>

                    <div>
                      <span className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm">
                        {notice.category ||
                          "General"}
                      </span>
                    </div>

                  </div>

                  {/* Description */}
                  <div className="bg-purple-50 rounded-2xl p-5 mt-6">

                    <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                      {notice.description}
                    </p>

                  </div>

                  {/* Image Preview */}
                  {notice.fileType?.startsWith(
                    "image/"
                  ) &&
                    notice.fileData && (
                      <div className="mt-6">

                        <img
                          src={notice.fileData}
                          alt={notice.title}
                          onClick={() =>
                            setPreviewImage(
                              notice.fileData
                            )
                          }
                          className="rounded-2xl border border-purple-100 w-full max-h-[500px] object-contain cursor-pointer hover:scale-[1.01] transition"
                        />

                        <a
                          href={notice.fileData}
                          download
                          className="btn bg-green-600 hover:bg-green-700 text-white border-none rounded-xl mt-4"
                        >
                          <Download size={18} />
                          Download Image
                        </a>

                      </div>
                    )}

                  {/* PDF */}
                  {notice.fileType ===
                    "application/pdf" &&
                    notice.fileData && (
                      <div className="flex flex-wrap gap-3 mt-6">


                        <a
                          href={notice.fileData}
                          download
                          className="btn bg-purple-600 hover:bg-purple-700 text-white border-none rounded-2xl flex items-center gap-2 p-3"
                        >
                          <Download size={18} />
                          Download PDF
                        </a>

                      </div>
                    )}

                  {/* Other Files */}
                  {notice.fileData &&
                    !notice.fileType?.startsWith(
                      "image/"
                    ) &&
                    notice.fileType !==
                      "application/pdf" && (
                      <div className="mt-6">

                        <a
                          href={notice.fileData}
                          download
                          className="btn bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl"
                        >
                          <Download size={18} />
                          Download File
                        </a>

                      </div>
                    )}

                </div>

              </div>
            ))}

          </div>
        )}

        {/* Image Modal */}
        {previewImage && (
          <div className="fixed inset-0 bg-black/80 z-50 flex justify-center items-center p-4">

            <button
              onClick={() =>
                setPreviewImage(null)
              }
              className="absolute top-5 right-5 bg-white rounded-full p-2"
            >
              <X size={24} />
            </button>

            <img
              src={previewImage}
              alt="Preview"
              className="max-w-full max-h-[90vh] rounded-2xl"
            />

          </div>
        )}

      </div>
    </div>
  );
}