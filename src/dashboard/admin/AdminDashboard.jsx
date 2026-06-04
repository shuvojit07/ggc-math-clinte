import { useEffect, useState } from "react";
import {
  Users,
  ShieldCheck,
  Bell,
  MessageSquare,
  FileText,
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/admin-stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    {
      title: "Students",
      value: stats.students || 0,
      icon: Users,
      bg: "from-blue-500 to-indigo-600",
    },
    {
      title: "Admins",
      value: stats.admins || 0,
      icon: ShieldCheck,
      bg: "from-green-500 to-emerald-600",
    },
    {
      title: "Notices",
      value: stats.notices || 0,
      icon: Bell,
      bg: "from-purple-500 to-violet-600",
    },
    {
      title: "Messages",
      value: stats.messages || 0,
      icon: MessageSquare,
      bg: "from-pink-500 to-rose-600",
    },
    {
      title: "Notifications",
      value: stats.notifications || 0,
      icon: FileText,
      bg: "from-orange-500 to-amber-600",
    },
  ];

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
          <div>
            <h1 className="text-4xl font-bold">
              Admin Dashboard
            </h1>

            <p className="text-white/80 mt-2 text-lg">
              Manage students, admins, notices and messages
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl px-8 py-5 text-center">
            <p className="text-sm text-white/80">
              Total Records
            </p>

            <h3 className="text-4xl font-bold">
              {(stats.students || 0) +
                (stats.admins || 0) +
                (stats.notices || 0) +
                (stats.messages || 0)}
            </h3>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="group relative overflow-hidden bg-white rounded-3xl shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.bg} opacity-5 group-hover:opacity-10 transition-all`}
              />

              <div className="p-6 relative z-10">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.bg} flex items-center justify-center text-white shadow-lg mb-5`}
                >
                  <Icon size={30} />
                </div>

                <h2 className="text-gray-500 font-medium">
                  {card.title}
                </h2>

                <p className="text-4xl font-bold text-gray-800 mt-2">
                  {card.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Overview */}
      <div className="mt-10 bg-white rounded-3xl shadow-xl border border-purple-100 p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          System Overview
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-purple-50 rounded-2xl p-5">
            <p className="text-gray-500">Students</p>
            <h3 className="text-3xl font-bold text-purple-700">
              {stats.students || 0}
            </h3>
          </div>

          <div className="bg-green-50 rounded-2xl p-5">
            <p className="text-gray-500">Admins</p>
            <h3 className="text-3xl font-bold text-green-700">
              {stats.admins || 0}
            </h3>
          </div>

          <div className="bg-pink-50 rounded-2xl p-5">
            <p className="text-gray-500">Messages</p>
            <h3 className="text-3xl font-bold text-pink-700">
              {stats.messages || 0}
            </h3>
          </div>

          <div className="bg-orange-50 rounded-2xl p-5">
            <p className="text-gray-500">Notifications</p>
            <h3 className="text-3xl font-bold text-orange-700">
              {stats.notifications || 0}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}