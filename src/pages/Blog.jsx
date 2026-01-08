import { useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-100 py-12 px-4 pt-24"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-4xl font-bold text-gray-800 mb-8"
        >
          Bankist Blog
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-lg text-gray-600 leading-relaxed mb-8"
        >
          Stay updated with the latest insights on personal finance, banking
          trends, and tips to manage your money better.
        </motion.p>
        <div className="space-y-8">
          <motion.article
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              The Future of Digital Banking
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Explore how technology is transforming the way we bank, from
              mobile apps to AI-driven financial advice.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Published on October 15, 2023
            </p>
          </motion.article>
          <motion.article
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Budgeting Tips for Beginners
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Learn the basics of creating and sticking to a budget that works
              for your lifestyle and financial goals.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Published on September 28, 2023
            </p>
          </motion.article>
          <motion.article
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.5 }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Investing 101: Getting Started
            </h2>
            <p className="text-gray-600 leading-relaxed">
              A beginner's guide to understanding investments and building
              wealth over time.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Published on September 10, 2023
            </p>
          </motion.article>
        </div>
      </div>
    </motion.div>
  );
}
