import { useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Pricing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 pt-24 md:mt-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={container}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.h1
          variants={cardVariant}
          className="text-4xl font-bold text-gray-800 mb-8 text-left"
        >
          Pricing Plans
        </motion.h1>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Basic",
              price: "$0",
              features: [
                "Unlimited transactions",
                "Basic budgeting tools",
                "24/7 support",
              ],
            },
            {
              name: "Pro",
              price: "$9.99",
              features: [
                "Everything in Basic",
                "Advanced analytics",
                "Priority support",
              ],
              highlight: true,
            },
            {
              name: "Enterprise",
              price: "Contact us",
              features: [
                "Everything in Pro",
                "Custom integrations",
                "Dedicated account manager",
              ],
            },
          ].map((plan, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -10 }}
              className={`bg-white p-6 rounded-lg shadow-md ${
                plan.highlight ? "border-2 border-green-500" : ""
              }`}
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                {plan.name}
              </h2>
              <p className="text-3xl font-bold text-gray-800 mb-4">
                {plan.price}/month
              </p>
              <ul className="mt-4 space-y-2 text-left">
                {plan.features.map((f, j) => (
                  <li key={j}>✓ {f}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
