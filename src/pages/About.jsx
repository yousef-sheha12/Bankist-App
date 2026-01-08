import { useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-100 py-8 px-4 sm:py-12 sm:px-6 lg:py-16 lg:px-8 pt-24"
    >
      <div className="max-w-4xl mx-auto md:mt-10">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 sm:mb-8"
        >
          About Us
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-base sm:text-lg text-gray-600 leading-relaxed"
        >
          Welcome to Bankist! We are a modern banking solution designed to make
          managing your finances simple and secure. Our mission is to provide
          innovative financial services that empower individuals and businesses
          to achieve their goals.
        </motion.p>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-base sm:text-lg text-gray-600 leading-relaxed mt-4"
        >
          Founded with a vision to revolutionize banking, Bankist offers a range
          of features including instant transfers, budgeting tools, and
          personalized insights. Join us today and experience the future of
          banking.
        </motion.p>
      </div>
    </motion.div>
  );
}
