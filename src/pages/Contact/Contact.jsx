
import axios from "axios";
import Swal from "sweetalert2";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
} from "react-icons/fa";

export default function Contact() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    try {
      const res = await axios.post(
        "http://localhost:5000/contact-messages",
        data
      );

      if (res.data) {
        Swal.fire({
          icon: "success",
          title: "Message Sent Successfully",
          text: "Your message has been sent to admin.",
          timer: 2000,
          showConfirmButton: false,
        });

        form.reset();
      }
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Message send failed",
      });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            Contact Us
          </h1>

          <p className="max-w-3xl mx-auto text-lg text-blue-100">
            We are always here to help students,
            parents and visitors.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h2 className="text-3xl font-bold mb-8">
              Get In Touch
            </h2>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-blue-600 text-xl" />
                <div>
                  <h3 className="font-semibold">
                    Phone
                  </h3>
                  <p className="text-gray-500">
                    +8801712345678
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-red-500 text-xl" />
                <div>
                  <h3 className="font-semibold">
                    Email
                  </h3>
                  <p className="text-gray-500">
                    info@college.edu
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-green-600 text-xl" />
                <div>
                  <h3 className="font-semibold">
                    Address
                  </h3>
                  <p className="text-gray-500">
                    2R4G+QX7, Gopalganj Town Rd,
                    Gopalganj
                  </p>
                </div>
              </div>

              <a
                href="#"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h2 className="text-3xl font-bold mb-8">
              Send Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                required
                className="w-full border rounded-xl px-4 py-3"
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full border rounded-xl px-4 py-3"
              />

              <input
                name="subject"
                type="text"
                placeholder="Subject"
                required
                className="w-full border rounded-xl px-4 py-3"
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
                className="w-full border rounded-xl px-4 py-3"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 rounded-xl font-semibold"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 bg-white rounded-3xl overflow-hidden shadow-xl">
          <iframe
            title="College Location"
            src="https://www.google.com/maps?q=2R4G+QX7,Gopalganj+Town+Rd,Gopalganj,Bangladesh&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}

