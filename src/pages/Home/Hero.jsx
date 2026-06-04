import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white">
        <span className="bg-purple-600 px-4 py-2 rounded-full text-sm font-medium">
          Mathematics Department Portal
        </span>

        <h1 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
          Mathematics Department
          <span className="text-purple-400 block">
            Gopalganj Govt. College
          </span>
        </h1>

        <p className="text-lg md:text-xl mt-6 text-gray-200 max-w-3xl mx-auto">
          Welcome to the official Mathematics Department
          portal. Access notices, academic information,
          class schedules, results, departmental activities,
          and student services from one platform.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/gallery"
            className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl font-semibold transition"
          >
            Explore Gallery
          </Link>

          <Link
            to="/login"
            className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-xl font-semibold transition"
          >
            Student Login
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-3xl font-bold">500+</h2>
            <p className="text-gray-300">Students</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-3xl font-bold">20+</h2>
            <p className="text-gray-300">Faculty Members</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-3xl font-bold">15+</h2>
            <p className="text-gray-300">Research Projects</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-3xl font-bold">95%</h2>
            <p className="text-gray-300">Success Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}