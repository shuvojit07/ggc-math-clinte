import {
  FaUserGraduate,
  FaBell,
  FaChalkboardTeacher,
  FaImages,
  FaComments,
  FaBookOpen,
} from "react-icons/fa";

import { motion } from "framer-motion";

export default function Features() {
  const features = [
    {
      icon: <FaUserGraduate size={38} />,
      title: "Student Management",
      description:
        "Manage student profiles, records and activities efficiently.",
    },
    {
      icon: <FaBell size={38} />,
      title: "Notice Board",
      description:
        "Share important announcements and updates instantly.",
    },
    {
      icon: <FaChalkboardTeacher size={38} />,
      title: "Teacher Directory",
      description:
        "Access faculty information and contact details easily.",
    },
    {
      icon: <FaImages size={38} />,
      title: "Campus Gallery",
      description:
        "Showcase events, achievements and campus memories.",
    },
    {
      icon: <FaComments size={38} />,
      title: "Messaging System",
      description:
        "Communicate seamlessly between students and teachers.",
    },
    {
      icon: <FaBookOpen size={38} />,
      title: "Academic Resources",
      description:
        "Access notes, documents and learning materials anytime.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-purple-100 text-purple-700 font-medium mb-5">
            🚀 Powerful Features
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Why Choose Mathematics Department
          </h2>

          <p className="text-gray-500 text-lg max-w-3xl mx-auto mt-5">
            Everything you need to manage your campus
            digitally with modern tools, communication,
            and academic resources.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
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
              className="group bg-white border border-purple-100 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-violet-600 text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-all duration-300">
                {item.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-500 leading-relaxed">
                {item.description}
              </p>

              {/* Bottom Line */}
              <div className="mt-6 h-1 w-0 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full group-hover:w-full transition-all duration-500"></div>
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
          <div className="bg-gradient-to-r from-purple-700 via-violet-600 to-fuchsia-600 rounded-3xl p-10 text-center text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">
              Everything In One Platform
            </h3>

            <p className="text-purple-100 max-w-2xl mx-auto">
              Campus Connect brings together notices,
              communication, academic resources and
              student management in a single modern
              platform.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}