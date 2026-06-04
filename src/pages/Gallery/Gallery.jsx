import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
    "https://images.unsplash.com/photo-1562774053-701939374585",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644",
    "https://images.unsplash.com/photo-1571260899304-425eee4c7efc",
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846",
    "https://images.unsplash.com/photo-1564981797816-1043664bf78d",
    "https://images.unsplash.com/photo-1544531586-fde5298cdd40",
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
            Campus Memories
          </span>

          <h1 className="text-5xl md:text-6xl font-black mt-6 text-gray-900">
            Gallery Showcase
          </h1>

          <p className="text-gray-500 mt-5 text-lg max-w-2xl mx-auto">
            Explore unforgettable moments, events, achievements and campus life.
          </p>
        </motion.div>

        {/* Gallery */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl shadow-xl cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={`${image}?auto=format&fit=crop&w=1200&q=80`}
                alt=""
                className="w-full h-80 object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-bold text-xl">
                    Campus Life
                  </h3>
                  <p className="text-sm text-gray-200">
                    Click to view image
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={`${selectedImage}?auto=format&fit=crop&w=1600&q=100`}
              alt=""
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="max-h-[90vh] max-w-6xl rounded-3xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}