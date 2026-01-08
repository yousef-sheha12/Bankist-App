import { Link } from "react-router-dom";
import { useUIStore } from "../store/uiStore";

export default function Footer() {
  const openModal = useUIStore((s) => s.openModal);

  return (
    <footer className="bg-[#37383d] text-white py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 flex flex-col items-center">
      {/* قسم الدعوة للاشتراك (Call to Action) */}
      <div className="max-w-4xl text-center border-b border-gray-600 pb-12 sm:pb-16 lg:pb-20 w-full">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold leading-tight mb-8 sm:mb-10 lg:mb-12 max-w-3xl mx-auto">
          The best day to join Bankist was one year ago. The second best is
          today!
        </h2>

        <button
          onClick={openModal}
          className="bg-[#5ec576] hover:bg-[#4bbb65] text-[#37383d] text-sm sm:text-base lg:text-lg font-semibold py-3 sm:py-4 lg:py-5 px-6 sm:px-8 lg:px-10 rounded-full transition-all duration-300"
        >
          Open your free account today!
        </button>
      </div>

      {/* روابط التنقل (Navigation Links) */}
      <div className="mt-12 sm:mt-16 lg:mt-20">
        <ul className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-3 sm:gap-y-4 text-gray-200 text-base sm:text-lg lg:text-xl">
          <li>
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-white transition-colors">
              About
            </Link>
          </li>
          <li>
            <Link to="/pricing" className="hover:text-white transition-colors">
              Pricing
            </Link>
          </li>
          <li>
            <Link
              to="/terms-of-use"
              className="hover:text-white transition-colors"
            >
              Terms of Use
            </Link>
          </li>
          <li>
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link to="/careers" className="hover:text-white transition-colors">
              Careers
            </Link>
          </li>
          <li>
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
          </li>
          <li>
            <Link
              to="/contact-us"
              className="hover:text-white transition-colors"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>

      {/* اللوجو (Logo) */}
      <div className="mt-12 sm:mt-14 lg:mt-16 mb-8 sm:mb-10 lg:mb-12 p-4">
        <img
          src="/img/icon.png" // تأكد من مسار الصورة الصحيح للوجو الخاص بك
          alt="Bankist Logo"
          className="w-16 h-16 sm:w-18 sm:h-18 lg:w-19 lg:h-20"
        />
      </div>

      {/* حقوق الملكية (Copyright) */}
      <div className="text-center text-gray-400 text-xs sm:text-sm leading-relaxed max-w-2xl px-4">
        <p>
          © Copyright by
          <span className="text-gray-200 border-b border-[#5ec576]">
            <a
              target="blank"
              href="https://www.linkedin.com/in/yousef-sheha-1a9316375"
            >
              Yousef Sheha
            </a>
          </span>
          . Use for learning or your portfolio. Don't use to teach. Don't claim
          as your own product.
        </p>
      </div>
    </footer>
  );
}
