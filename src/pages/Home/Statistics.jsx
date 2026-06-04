
import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBell,
  FaBuilding,
} from "react-icons/fa";

export default function Statistics() {
  const stats = [
    {
      number: "500+",
      title: "Students",
      icon: <FaUserGraduate />,
    },
    {
      number: "50+",
      title: "Teachers",
      icon: <FaChalkboardTeacher />,
    },
    {
      number: "100+",
      title: "Notices",
      icon: <FaBell />,
    },
    {
      number: "10+",
      title: "Departments",
      icon: <FaBuilding />,
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-purple-50 via-white to-purple-50">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-fuchsia-300/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-purple-100 text-purple-700 font-medium mb-5">
            📊 Campus Statistics
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Our Growing Community
          </h2>

          <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-4">
            Empowering students and faculty through
            modern digital campus management.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="group relative bg-white rounded-3xl p-8 shadow-lg border border-purple-100 hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 overflow-hidden"
            >
              {/* Glow */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl"></div>

              {/* Icon */}
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 text-white flex items-center justify-center text-2xl shadow-lg mb-6 group-hover:scale-110 transition-all duration-500">
                {item.icon}
              </div>

              {/* Number */}
              <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-purple-700 to-fuchsia-600 bg-clip-text text-transparent">
                {item.number}
              </h2>

              {/* Title */}
              <p className="text-gray-500 text-center mt-3 font-medium">
                {item.title}
              </p>

              {/* Bottom Line */}
              <div className="mt-6 h-1 w-0 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full mx-auto group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-purple-700 via-violet-600 to-fuchsia-600 rounded-[32px] p-10 text-center text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">
              Building The Future Of Education
            </h3>

            <p className="text-purple-100 max-w-2xl mx-auto">
              Campus Connect helps institutions manage
              students, teachers, resources and
              communication through a modern digital
              platform.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

