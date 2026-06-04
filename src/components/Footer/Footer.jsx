
import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-violet-900 to-purple-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
         Mathematics Department
            </h2>

            <p className="text-purple-200 leading-relaxed">
              A modern digital campus platform for
              managing students, notices, teachers,
              resources and communication in one
              place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-xl mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-purple-200">
              <li>
                <a
                  href="/"
                  className="hover:text-white transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/teachers"
                  className="hover:text-white transition"
                >
                  Teachers
                </a>
              </li>

              <li>
                <a
                  href="/gallery"
                  className="hover:text-white transition"
                >
                  Gallery
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="hover:text-white transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-bold text-xl mb-4">
              Features
            </h3>

            <ul className="space-y-3 text-purple-200">
              <li>Student Management</li>
              <li>Notice Board</li>
              <li>Teacher Directory</li>
              <li>Messaging System</li>
              <li>Academic Resources</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-xl mb-4">
              Contact
            </h3>

            <p className="text-purple-200 mb-4">
              Department of Mathematics
            </p>

            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaYoutube />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-purple-300 text-sm">
            © 2026 Shuuvojit Tikader. All Rights
            Reserved.
          </p>

          <p className="text-purple-400 text-sm">
            Developed by Shuvojit Tikader
          </p>
        </div>
      </div>
    </footer>
  );
}

