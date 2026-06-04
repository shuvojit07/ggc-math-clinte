import { useEffect, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Download,
} from "lucide-react";

export default function LatestNotices() {
  const [notices, setNotices] = useState([]);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/notices"
      );

      const now = new Date();
      const last72Hours = 72 * 60 * 60 * 1000;

      const latestNotices = res.data
        .filter((notice) => {
          if (!notice.createdAt) return false;

          const noticeDate = new Date(
            notice.createdAt
          );

          return (
            now.getTime() -
              noticeDate.getTime() <=
            last72Hours
          );
        })
        .sort(
          (a, b) =>
            new Date(b.createdAt) -
            new Date(a.createdAt)
        )
        .slice(0, 3);

      setNotices(latestNotices);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-24 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 flex justify-center">
          <span className="loading loading-spinner loading-lg text-purple-600"></span>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 bg-gradient-to-b from-purple-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-5 py-2 rounded-full font-medium mb-4">
            Latest Updates
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Latest Notices
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Notices published within the last
            72 hours.
          </p>
        </div>

        {/* Empty State */}
        {notices.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center border border-purple-100">
            <h3 className="text-2xl font-bold text-gray-700">
              No Recent Notices
            </h3>

            <p className="text-gray-500 mt-2">
              No notices were published in the
              last 72 hours.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {notices.map((notice) => (
              <div
                key={notice._id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-purple-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 to-violet-700 p-5 text-white">
                  <h3 className="text-xl font-bold line-clamp-2">
                    {notice.title}
                  </h3>

                  <p className="text-sm mt-2 opacity-90">
                    {notice.category}
                  </p>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-gray-600 line-clamp-4 min-h-[96px]">
                    {notice.description}
                  </p>

                  <div className="flex items-center gap-2 mt-5 text-sm text-gray-500">
                    <CalendarDays size={16} />
                    {notice.createdAt
                      ? new Date(
                          notice.createdAt
                        ).toLocaleDateString()
                      : "N/A"}
                  </div>

                  <div className="flex gap-3 mt-6">
                    

                    {notice.fileData && (
                      <a
                        href={notice.fileData}
                        download
                        className="btn btn-outline border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white rounded-2xl flex items-center gap-2 p-3 "
                      >
                        <Download size={18} />
                        Download
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {selectedNotice && (
          <dialog className="modal modal-open">
            <div className="modal-box max-w-5xl">
              <h3 className="font-bold text-3xl mb-3">
                {selectedNotice.title}
              </h3>

              <div className="badge badge-secondary mb-4">
                {selectedNotice.category}
              </div>

              <p className="whitespace-pre-line mb-6">
                {selectedNotice.description}
              </p>

              {/* Image Preview */}
              {selectedNotice.fileType?.startsWith(
                "image/"
              ) &&
                selectedNotice.fileData && (
                  <img
                    src={selectedNotice.fileData}
                    alt={selectedNotice.title}
                    className="rounded-2xl w-full mb-5"
                  />
                )}

              {/* PDF Preview */}
              {selectedNotice.fileType ===
                "application/pdf" &&
                selectedNotice.fileData && (
                  <iframe
                    src={selectedNotice.fileData}
                    title={selectedNotice.title}
                    className="w-full h-[600px] border rounded-2xl mb-5"
                  />
                )}

              {/* Download */}
              {selectedNotice.fileData && (
                <a
                  href={selectedNotice.fileData}
                  download
                  className="btn bg-purple-600 hover:bg-purple-700 text-white border-none"
                >
                  <Download size={18} />
                  Download File
                </a>
              )}

              <div className="modal-action">
                <button
                  className="btn"
                  onClick={() =>
                    setSelectedNotice(null)
                  }
                >
                  Close
                </button>
              </div>
            </div>
          </dialog>
        )}
      </div>
    </section>
  );
}