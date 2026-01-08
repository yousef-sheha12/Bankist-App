import { useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Careers() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-100 py-12 px-4 pt-24"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ x: -20 }}
          animate={{ x: 0 }}
          className="text-4xl font-bold text-gray-800 mb-8"
        >
          Careers at Bankist
        </motion.h1>
        <div className="space-y-6">
          {[
            { title: "Frontend Developer", loc: "Remote", type: "Full-time" },
            { title: "UX/UI Designer", loc: "New York", type: "Full-time" },
            {
              title: "Financial Analyst",
              loc: "San Francisco",
              type: "Full-time",
            },
          ].map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {job.title}
              </h2>
              <p className="text-sm text-gray-500">
                Location: {job.loc} | Type: {job.type}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
