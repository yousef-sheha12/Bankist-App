import React, { useState } from "react";
import user1 from "/img/user-1.jpg";
import user2 from "/img/user-2.jpg";
import user3 from "/img/user-3.jpg";
const Slider = () => {
  const [curr, setCurr] = useState(0);

  const slides = [
    {
      name: "Aarav Lynn",
      photo: user1, // صورة تجريبية
      title: "Best financial decision ever!",
      text: "Switching to this platform completely changed how I manage my wealth. Between the zero-fee transfers and the high-interest savings, I've saved more in six months than I did in three years with my previous bank. It's not just a bank; it's a tool for financial freedom.",
      location: "San Francisco, USA",
    },
    {
      name: "Mony Parker",
      photo: user2, // صورة تجريبية
      title: "The interface is just so intuitive and clean.",
      text: "I wanted to declutter my life, and that included my wallet. Now, I don't carry dozens of cards or worry about paper statements. Everything is digital, streamlined, and perfectly organized within one app. It’s the ultimate solution for anyone looking to simplify their daily routine.",
      location: "London, UK",
    },
    {
      name: "James Miller",
      photo: user3, // صورة تجريبية
      title: "Finally free from old-school banks",
      text: "No more waiting in long lines, no more confusing paperwork, and definitely no more hidden fees. I finally feel like I’m in control of my money instead of being managed by a traditional institution. It’s fast, transparent, and exactly what modern banking should look like.",
      location: "Egypt, Cairo",
    },
  ];

  const nextSlide = () => setCurr(curr === slides.length - 1 ? 0 : curr + 1);
  const prevSlide = () => setCurr(curr === 0 ? slides.length - 1 : curr - 1);

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 lg:py-40 bg-gray-50 overflow-hidden relative border-t border-gray-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* العناوين العلوية */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <h3 className="text-[#5ec576] font-bold uppercase tracking-wider mb-4 text-base sm:text-lg">
            Not sure yet?
          </h3>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-700 leading-tight max-w-3xl">
            Millions of Bankists are already making their lives simpler.
          </h2>
        </div>

        {/* منطقة السلايدر */}
        <div className="relative h-[400px] sm:h-[450px]">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-all duration-700 ease-in-out flex flex-col items-start px-8 md:px-4 sm:px-8 lg:px-12 xl:px-20`}
              style={{
                transform: `translateX(${(i - curr) * 100}%)`,
                opacity: i === curr ? 1 : 0,
              }}
            >
              {/* علامة الاقتباس الخضراء */}
              <div className="text-[#5ec576] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif absolute -left-2 sm:-left-4 -top-4 sm:-top-6 lg:-top-8 opacity-40">
                "
              </div>

              <h4 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 lg:mb-8 text-gray-800">
                {s.title}
              </h4>

              <p className="text-base sm:text-lg lg:text-xl text-gray-500 leading-relaxed mb-8 sm:mb-10 lg:mb-12 italic max-w-4xl">
                {s.text}
              </p>

              {/* بيانات المستخدم */}
              <div className="flex items-center gap-3 sm:gap-5">
                <img
                  src={s.photo}
                  className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover shadow-lg"
                  alt={s.name}
                />
                <div>
                  <h6 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800">
                    {s.name}
                  </h6>
                  <p className="text-gray-400 text-sm sm:text-base">
                    {s.location}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* أزرار التحكم (الأسهم) */}
          <button
            onClick={prevSlide}
            className="absolute top-1/4 -left-4 md:-left-8 sm:-left-12 lg:-left-16 transform -translate-y-1/2 bg-white w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-all z-10"
          >
            <span className="text-lg sm:text-xl lg:text-2xl text-gray-600">
              ←
            </span>
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/4 -right-4 md:-right-8 sm:-right-12 lg:-right-16 transform -translate-y-1/2 bg-white w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-all z-10"
          >
            <span className="text-lg sm:text-xl lg:text-2xl text-gray-600">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Slider;
