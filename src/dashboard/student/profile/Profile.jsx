import { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../../../hooks/useAuth";
import {
  FaUserGraduate,
  FaEnvelope,
  FaPhone,
  FaIdCard,
  FaUniversity,
  FaEdit,
  FaSave,
} from "react-icons/fa";

export default function Profile() {
  const { user } = useAuth();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    department: "",
    session: "",
  });

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`http://localhost:5000/users/${user.email}`)
        .then((res) => {
          setStudent(res.data);

          setFormData({
            name: res.data.name || "",
            phone: res.data.phone || "",
            department: res.data.department || "",
            session: res.data.session || "",
          });
        })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const handleUpdate = async () => {
    try {
      const res = await axios.patch(
        `http://localhost:5000/users/${student.email}`,
        formData
      );

      setStudent(res.data);

      setEditOpen(false);

      alert("Profile Updated Successfully");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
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
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 via-violet-600 to-fuchsia-600 rounded-3xl shadow-2xl p-8 text-white mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            <div className="flex items-center gap-5">

              {student?.photoURL ? (
                <img
                  src={student.photoURL}
                  alt={student.name}
                  className="w-28 h-28 rounded-full border-4 border-white object-cover"
                />
              ) : (
                <div className="w-28 h-28 rounded-full border-4 border-white bg-white/20 flex items-center justify-center text-4xl font-bold">
                  {student?.name?.charAt(0)?.toUpperCase()}
                </div>
              )}

              <div>
                <h1 className="text-4xl font-bold">
                  {student?.name}
                </h1>

                <p className="text-white/80 mt-2">
                  {student?.department}
                </p>

                <p className="text-white/70">
                  Registration: {student?.registration}
                </p>
              </div>
            </div>

            <button
              onClick={() => setEditOpen(true)}
              className="btn bg-white text-purple-700 hover:bg-purple-100 border-none rounded-2xl flex items-center gap-2 p-3"
            >
              <FaEdit />
              Edit Profile
            </button>

          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6 hover:-translate-y-1 transition">
            <FaUserGraduate className="text-4xl text-purple-600 mb-4" />
            <h3 className="font-semibold text-lg">
              Full Name
            </h3>
            <p className="text-gray-500 mt-2">
              {student?.name || "N/A"}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6 hover:-translate-y-1 transition">
            <FaEnvelope className="text-4xl text-green-600 mb-4" />
            <h3 className="font-semibold text-lg">
              Email Address
            </h3>
            <p className="text-gray-500 mt-2 break-all">
              {student?.email || "N/A"}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6 hover:-translate-y-1 transition">
            <FaPhone className="text-4xl text-blue-600 mb-4" />
            <h3 className="font-semibold text-lg">
              Phone Number
            </h3>
            <p className="text-gray-500 mt-2">
              {student?.phone || "N/A"}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6 hover:-translate-y-1 transition">
            <FaIdCard className="text-4xl text-red-600 mb-4" />
            <h3 className="font-semibold text-lg">
              Registration
            </h3>
            <p className="text-gray-500 mt-2">
              {student?.registration || "N/A"}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6 hover:-translate-y-1 transition">
            <FaUniversity className="text-4xl text-yellow-600 mb-4" />
            <h3 className="font-semibold text-lg">
              Department
            </h3>
            <p className="text-gray-500 mt-2">
              {student?.department || "N/A"}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6 hover:-translate-y-1 transition">
            <FaUniversity className="text-4xl text-cyan-600 mb-4" />
            <h3 className="font-semibold text-lg">
              Session
            </h3>
            <p className="text-gray-500 mt-2">
              {student?.session || "N/A"}
            </p>
          </div>

        </div>

        {/* Edit Modal */}
        {editOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">

            <div className="bg-white rounded-3xl p-6 w-full max-w-lg">

              <h2 className="text-2xl font-bold mb-6">
                Edit Profile
              </h2>

              <div className="space-y-4">

                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="input input-bordered w-full"
                />

                <input
                  type="text"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value,
                    })
                  }
                  className="input input-bordered w-full"
                />

                <input
                  type="text"
                  placeholder="Department"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      department: e.target.value,
                    })
                  }
                  className="input input-bordered w-full"
                />

                <input
                  type="text"
                  placeholder="Session"
                  value={formData.session}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      session: e.target.value,
                    })
                  }
                  className="input input-bordered w-full"
                />

              </div>

              <div className="flex justify-end gap-3 mt-6">

                <button
                  onClick={() => setEditOpen(false)}
                  className="btn"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdate}
                  className="btn bg-purple-600 hover:bg-purple-700 text-white border-none"
                >
                  <FaSave />
                  Save Changes
                </button>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}