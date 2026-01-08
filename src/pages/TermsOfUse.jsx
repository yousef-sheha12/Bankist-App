import { useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function TermsOfUse() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gray-100 py-8 px-4 sm:py-12 sm:px-6 lg:py-16 lg:px-8 pt-24"
    >
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-sm md:mt-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Terms of Use</h1>
        <div className="space-y-8">
          {[
            {
              h: "Welcome",
              p: "Welcome to Bankist. By using our services, you agree to comply with and be bound by the following terms and conditions.",
            },
            {
              h: "1. Acceptance of Terms",
              p: "By accessing and using Bankist, you accept and agree to be bound by the terms and provision of this agreement.",
            },
            {
              h: "2. Use License",
              p: "Permission is granted to temporarily use Bankist for personal, non-commercial transitory viewing only.",
            },
            {
              h: "3. Disclaimer",
              p: "The materials on Bankist are provided on an 'as is' basis. Bankist makes no warranties, expressed or implied.",
            },
            {
              h: "4. Limitations",
              p: "In no event shall Bankist or its suppliers be liable for any damages arising out of the use or inability to use Bankist.",
            },
          ].map((item, i) => (
            <motion.section
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                {item.h}
              </h2>
              <p className="text-gray-600 leading-relaxed">{item.p}</p>
            </motion.section>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
