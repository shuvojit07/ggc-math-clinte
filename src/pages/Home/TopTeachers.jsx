
import { motion } from "framer-motion";
import { GraduationCap, Star } from "lucide-react";

export default function TopTeachers() {
  const teachers = [
    {
      name: "MD. Moniruzzaman Sheikh",
      department: "Mathematics",
      image:
        "https://i.ibb.co.com/67wZC6NL/94b9fd9c-4c28-4148-b315-96b16fca7b.jpg",
    },
    {
      name: "Wahiduzzaman Mollah",
      department: "Mathematics",
      image:
        "https://i.ibb.co.com/jkmCz1fb/20240216215015-IMG-8778-JPG-1.jpg",
    },
    {
      name: "Gautam Bishwas",
      department: "Mathematics",
      image:
        "https://i.ibb.co.com/B5JvRdPQ/20240218034820-IMG-0130.jpg",
    },
    {
      name: "Titab Roy",
      department: "Mathematics",
      image:
        "https://i.ibb.co.com/Fqk8vPb1/20240215220402-IMG-8193-JPG.jpg",
    },
  ];

  return (
    <section className="relative py-5 overflow-hidden bg-gradient-to-b from-white via-purple-50 to-white">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-fuchsia-300/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-5 py-2 rounded-full font-medium mb-5">
            <GraduationCap size={18} />
            Featured Faculty
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Meet Our Top Teachers
          </h2>

          <p className="text-gray-500 text-lg mt-4 max-w-2xl mx-auto">
            Learn from experienced educators dedicated
            to academic excellence and student success.
          </p>
        </motion.div>

        {/* Teacher Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, index) => (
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
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl border border-purple-100 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-80 object-cover transition-all duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                <div className="absolute top-4 right-4 bg-white/90 text-purple-700 p-2 rounded-full shadow-lg">
                  <Star size={18} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {teacher.name}
                </h3>

                <p className="text-purple-600 font-medium">
                  {teacher.department}
                </p>

                <div className="mt-4 h-1 w-0 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full mx-auto group-hover:w-full transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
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
          className="grid md:grid-cols-3 gap-6 mt-20"
        >
          <div className="bg-white rounded-3xl p-8 text-center shadow-lg border border-purple-100">
            <h3 className="text-4xl font-bold text-purple-700">
              50+
            </h3>
            <p className="text-gray-500 mt-2">
              Expert Teachers
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 text-center shadow-lg border border-purple-100">
            <h3 className="text-4xl font-bold text-purple-700">
              15+
            </h3>
            <p className="text-gray-500 mt-2">
              Departments
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 text-center shadow-lg border border-purple-100">
            <h3 className="text-4xl font-bold text-purple-700">
              100%
            </h3>
            <p className="text-gray-500 mt-2">
              Student Support
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

