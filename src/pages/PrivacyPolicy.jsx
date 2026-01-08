import { useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-gray-100 py-12 px-4 pt-24"
    >
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-sm">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Privacy Policy
        </h1>
        <div className="space-y-8">
          {[
            {
              h: "1. Information We Collect",
              p: "We collect information you provide directly to us, such as when you create an account or use our services.",
            },
            {
              h: "2. How We Use Your Information",
              p: "We use your information to provide, maintain, and improve our services, process transactions, and communicate with you.",
            },
            {
              h: "3. Data Security",
              p: "We implement appropriate security measures to protect your personal information against unauthorized access.",
            },
          ].map((sec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                {sec.h}
              </h2>
              <p className="text-gray-600 leading-relaxed">{sec.p}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
