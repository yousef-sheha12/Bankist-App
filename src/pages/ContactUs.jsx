import { useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function ContactUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gray-100 py-12 px-4 pt-24"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h1
          variants={fadeInUp}
          className="text-4xl font-bold text-gray-800 mb-8"
        >
          Contact Us
        </motion.h1>
        <motion.p
          variants={fadeInUp}
          className="text-lg text-gray-600 leading-relaxed mb-8"
        >
          Have questions or need support? We're here to help. Reach out to us
          using the information below or fill out the form.
        </motion.p>
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div variants={fadeInUp}>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Get in Touch
            </h2>
            <div className="space-y-4">
              {["Email", "Phone", "Address"].map((item, i) => (
                <div key={i}>
                  <h3 className="font-semibold text-gray-800">{item}</h3>
                  <p className="text-gray-600">
                    {item === "Email" && "support@bankist.com"}
                    {item === "Phone" && "+1 (555) 123-4567"}
                    {item === "Address" &&
                      "123 Banking Street, Finance City, FC 12345"}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              visible: { opacity: 1, scale: 1 },
            }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Send us a Message
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Message</label>
                <textarea
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 outline-none"
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
