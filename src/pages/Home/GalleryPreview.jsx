import { Link } from "react-router-dom";
import { ArrowRight, Camera } from "lucide-react";

export default function GalleryPreview() {
  const images = [
    "https://images.unsplash.com/photo-1571260899304-425eee4c7efc",
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
    "https://images.unsplash.com/photo-1562774053-701939374585",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644",
    "https://images.unsplash.com/photo-1571260899304-425eee4c7efc",
  ];

  return (
    <section className="py-10 bg-gradient-to-b from-white via-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-5 py-2 rounded-full font-medium mb-5">
            <Camera size={18} />
            Campus Memories
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Campus Gallery
          </h2>

          <p className="text-gray-500 text-lg mt-4 max-w-2xl mx-auto">
            Explore unforgettable moments, campus
            activities, events, and student life.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl shadow-lg"
            >
              <img
                src={`${image}?auto=format&fit=crop&w=900&q=80`}
                alt={`Gallery ${index + 1}`}
                className="h-72 w-full object-cover transition-all duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end">
                <div className="p-5 text-white">
                  <h3 className="font-semibold text-lg">
                    Campus Life
                  </h3>
                  <p className="text-sm text-gray-200">
                    Student activities & events
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Card */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-purple-700 via-violet-600 to-fuchsia-600 rounded-3xl p-10 text-center text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-3">
              Discover More Moments
            </h3>

            <p className="text-purple-100 max-w-2xl mx-auto mb-8">
              Browse our complete gallery to explore
              campus events, celebrations, academic
              programs, and student achievements.
            </p>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-white text-purple-700 px-8 py-4 rounded-2xl font-semibold shadow-lg hover:scale-105 transition-all duration-300"
            >
              View Full Gallery
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}