import { Link } from "react-router-dom";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactBanner() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-800 via-violet-700 to-fuchsia-700"></div>

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-300/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] p-10 md:p-16 shadow-2xl text-center text-white"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-medium mb-6">
            <Sparkles size={16} />
            Mathematics Department Platform
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Ready To Join
            <span className="block bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
              Mathematics Department?
            </span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-purple-100 max-w-3xl mx-auto mb-10">
            Access notices, teacher information, academic resources,
            announcements and communication tools from one modern digital campus
            platform.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Link
              to="/register"
              className="group inline-flex items-center justify-center gap-2 bg-white text-purple-700 px-8 py-4 rounded-2xl font-semibold shadow-xl hover:scale-105 transition-all duration-300"
            >
              Register Now
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/30 bg-white/10 backdrop-blur-md px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-purple-700 transition-all duration-300"
            >
              <Mail size={18} />
              Contact Us
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white/10 rounded-3xl p-6 border border-white/10"
            >
              <h3 className="text-4xl font-bold">24/7</h3>

              <p className="text-purple-100 mt-2">Platform Access</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white/10 rounded-3xl p-6 border border-white/10"
            >
              <h3 className="text-4xl font-bold">100%</h3>

              <p className="text-purple-100 mt-2">Digital Management</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white/10 rounded-3xl p-6 border border-white/10"
            >
              <h3 className="text-4xl font-bold">Fast</h3>

              <p className="text-purple-100 mt-2">Communication</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
