
import {
  FaFacebookF,
  FaEnvelope,
  FaPhoneAlt,
  FaAward,
} from "react-icons/fa";

export default function Teachers() {
  const teachers = [
    {
      name: "MD. Moniruzzaman Sheikh",
      department: "Mathematics",
      experience: "15+ Years Experience",
      phone: "+8801712345678",
      email: "moniruzzaman@college.edu",
      facebook: "#",
      image:
        "https://i.ibb.co.com/67wZC6NL/94b9fd9c-4c28-4148-b315-96b16fca7b.jpg",
      speech:
        "Education is not only about achieving good grades; it is about developing wisdom, discipline, and strong moral values. Mathematics teaches logical thinking, patience, and problem-solving skills that help students throughout their lives. I encourage every student to stay curious, work consistently, and never fear failure. Every challenge is an opportunity to grow, and every effort you make today will shape a brighter future tomorrow.",
    },
    {
      name: "Wahiduzzaman Mollah",
      department: "Mathematics",
      experience: "12+ Years Experience",
      phone: "+8801812345678",
      email: "wahiduzzaman@college.edu",
      facebook: "#",
      image:
        "https://i.ibb.co.com/jkmCz1fb/20240216215015-IMG-8778-JPG-1.jpg",
      speech:
        "Mathematics is much more than numbers and formulas. It is a language that helps us understand patterns, solve problems, and make better decisions. Success comes from dedication, consistency, and a willingness to learn from mistakes. Believe in your abilities, maintain a positive mindset, and continue learning every day. Small improvements made consistently can lead to extraordinary achievements.",
    },
    {
      name: "Gautam Bishwas",
      department: "Mathematics",
      experience: "10+ Years Experience",
      phone: "+8801912345678",
      email: "gautam@college.edu",
      facebook: "#",
      image:
        "https://i.ibb.co.com/B5JvRdPQ/20240218034820-IMG-0130.jpg",
      speech:
        "Every student possesses unique talents and potential. The key to success is discovering your strengths and working tirelessly to improve them. Mathematics trains the mind to think critically and approach challenges logically. Stay focused on your goals, embrace lifelong learning, and never stop striving for excellence. Your future depends on the choices and efforts you make today.",
    },
    {
      name: "Titab Roy",
      department: "Mathematics",
      experience: "8+ Years Experience",
      phone: "+8801612345678",
      email: "titab@college.edu",
      facebook: "#",
      image:
        "https://i.ibb.co.com/Fqk8vPb1/20240215220402-IMG-8193-JPG.jpg",
      speech:
        "Knowledge becomes meaningful when it is shared, practiced, and applied for the benefit of society. Education empowers individuals to overcome obstacles and create opportunities. Mathematics teaches precision, creativity, and analytical thinking. I encourage students to remain disciplined, ask questions, seek understanding, and approach every challenge with confidence and determination.",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-slate-50 via-white to-blue-50 min-h-screen">
      {/* Hero Section */}
      <section
        className="relative py-32 overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-indigo-900/85 to-purple-900/80"></div>

        {/* Math Symbols */}
        <div className="absolute top-20 left-10 text-white/20 text-8xl animate-bounce">
          π
        </div>

        <div className="absolute bottom-16 right-16 text-white/20 text-8xl animate-pulse">
          ∑
        </div>

        <div className="absolute top-1/2 right-1/4 text-white/20 text-7xl animate-ping">
          ∞
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
          <div className="inline-block bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 mb-6">
            Department of Mathematics
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6">
            Our Faculty Members
          </h1>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-blue-100">
            Meet our dedicated educators who inspire students through
            knowledge, innovation, and excellence in Mathematics.
          </p>
        </div>
      </section>

      {/* Teachers */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-10">
          {teachers.map((teacher, index) => (
            <div
              key={index}
              className="group bg-white rounded-[30px] overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-slate-100"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-[700px] object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute top-5 left-5">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                    <FaAward />
                    Excellence in Mathematics
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h2 className="text-3xl font-bold text-slate-800">
                  {teacher.name}
                </h2>

                <p className="text-blue-600 font-semibold mt-2">
                  {teacher.department}
                </p>

                <p className="text-gray-500 mb-6">
                  {teacher.experience}
                </p>

                {/* Speech */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-600 p-6 rounded-2xl mb-6">
                  <h3 className="font-bold text-blue-700 mb-3">
                    Message To Students
                  </h3>

                  <p className="text-gray-700 leading-8">
                    {teacher.speech}
                  </p>
                </div>

                {/* Contact */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaPhoneAlt className="text-blue-600" />
                    {teacher.phone}
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <FaEnvelope className="text-red-500" />
                    {teacher.email}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <a
                    href={`mailto:${teacher.email}`}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-semibold transition"
                  >
                    Contact
                  </a>

                  <a
                    href={teacher.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="w-14 h-14 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center transition"
                  >
                    <FaFacebookF />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

