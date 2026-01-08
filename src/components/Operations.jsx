import { useState } from "react";

export default function Operations() {
  const [tab, setTab] = useState(1);

  // مصفوفة البيانات لكل تبويب بناءً على الصورة
  const operationsData = {
    1: {
      title: "Transfer money to anyone, instantly! No fees, no BS.",
      description:
        "Experience the speed of modern banking. Send money to friends or family globally in seconds. Our peer-to-peer network ensures your funds arrive immediately with zero hidden costs or transaction delays.",
      iconBg: "bg-[#fff4d3]", // لون الدائرة الصفراء
      btnText: "01 Instant Transfers",
      activeColor: "bg-[#ffcb03]",
    },
    2: {
      title: "Buy a home or make your dreams come true with instant loans.",
      description:
        "Need extra capital? Get approved for a loan in minutes, not days. Whether you're planning a major purchase or covering an unexpected expense, our flexible borrowing options come with competitive rates and instant payout.",
      iconBg: "bg-[#e4f9eb]", // لون الدائرة الخضراء
      btnText: "02 Instant Loans",
      activeColor: "bg-[#5ec576]",
    },
    3: {
      title: "No longer need your account? No problem, close it instantly.",
      description:
        "We believe in freedom and transparency. If you ever decide to leave, you can close your account with a single click. No paperwork, no long phone calls, and no exit fees—just total control over your financial journey.",
      iconBg: "bg-[#ffdbdb]", // لون الدائرة الحمراء
      btnText: "03 Instant Closing",
      activeColor: "bg-[#ff585f]",
    },
  };

  return (
    <section
      id="operations"
      className="py-16 sm:py-20 lg:py-24 xl:py-32 bg-gray-100 text-black"
    >
      <div className="ml-4 sm:ml-8 lg:ml-12 xl:ml-16 p-4 sm:p-6 lg:p-8 xl:p-10 mb-12 sm:mb-16 lg:mb-20 w-full max-w-4xl">
        <h2 className="uppercase text-[#5ec576] text-lg sm:text-xl lg:text-2xl font-semibold">
          Operations
        </h2>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl text-gray-700 font-semibold mt-2">
          Everything as simple as possible, but no simpler.
        </h3>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* أزرار التبويبات (Tabs) */}
        <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 mb-4 sm:mb-[-25px] relative z-10">
          <button
            onClick={() => setTab(1)}
            className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-3 font-bold rounded-full transition-all duration-300 cursor-pointer text-xs sm:text-sm lg:text-base ${
              tab === 1
                ? "bg-[#ffcb03] translate-y-[-10px]"
                : "bg-[#ffcb03] opacity-80"
            }`}
          >
            01 Instant Transfers
          </button>
          <button
            onClick={() => setTab(2)}
            className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-3 font-bold rounded-full transition-all duration-300 cursor-pointer text-xs sm:text-sm lg:text-base ${
              tab === 2
                ? "bg-[#5ec576] translate-y-[-10px]"
                : "bg-[#5ec576] opacity-80"
            }`}
          >
            02 Instant Loans
          </button>
          <button
            onClick={() => setTab(3)}
            className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-3 font-bold rounded-full transition-all duration-300 cursor-pointer text-xs sm:text-sm lg:text-base ${
              tab === 3
                ? "bg-[#ff585f]  translate-y-[-10px]"
                : "bg-[#ff585f]  opacity-80"
            }`}
          >
            03 Instant Closing
          </button>
        </div>

        {/* محتوى التبويب (Content Box) */}
        <div className="bg-white p-8 sm:p-12 lg:p-16 rounded-lg shadow-sm flex flex-col sm:flex-row items-start gap-6 sm:gap-8 lg:gap-12 text-left min-h-[300px] sm:min-h-[350px]">
          {/* الدائرة الملونة */}
          <div
            className={`w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 rounded-full flex-shrink-0 my-auto ${operationsData[tab].iconBg}`}
          ></div>

          <div className="animate__animated animate__fadeIn my-auto">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 lg:mb-8 text-gray-800 leading-tight">
              {operationsData[tab].title}
            </h3>
            <p className="text-gray-500 leading-relaxed text-sm sm:text-base lg:text-lg">
              {operationsData[tab].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
