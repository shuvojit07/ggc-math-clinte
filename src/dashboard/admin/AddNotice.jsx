import { useState } from "react";
import axios from "axios";

export default function AddNotice() {
  const [loading, setLoading] = useState(false);

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const form = e.target;

      const title = form.title.value;
      const category = form.category.value;
      const description = form.description.value;
      const file = form.file.files[0];

      let fileData = "";
      let fileType = "";

      if (file) {
        fileData = await convertToBase64(file);
        fileType = file.type;
      }

      const notice = {
        title,
        category,
        description,
        fileData,
        fileType,
        createdAt: new Date(),
      };

      await axios.post("http://localhost:5000/notices", notice);

      form.reset();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex items-center justify-center p-6">

      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 p-8 text-white">
          <h1 className="text-3xl font-bold">
            Publish Notice
          </h1>
          <p className="text-sm opacity-90 mt-1">
            Create and publish announcement for students
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-6"
        >

          {/* TITLE */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Notice Title
            </label>
            <input
              name="title"
              required
              placeholder="Enter notice title..."
              className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition"
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Category
            </label>
            <select
              name="category"
              className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition"
            >
              <option>Academic</option>
              <option>Examination</option>
              <option>Admission</option>
              <option>Scholarship</option>
              <option>Event</option>
              <option>General</option>
            </select>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              rows="6"
              required
              placeholder="Write detailed notice..."
              className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition resize-none"
            />
          </div>

          {/* FILE */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Attachment (Image / PDF)
            </label>

            <div className="mt-2 border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-violet-400 transition">
              <input
                type="file"
                name="file"
                accept=".pdf,image/*"
                className="w-full text-sm"
              />
              <p className="text-xs text-gray-400 mt-2">
                Max size: 500KB • PDF or Image
              </p>
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Publishing..." : "Publish Notice"}
          </button>

        </form>
      </div>
    </div>
  );
}