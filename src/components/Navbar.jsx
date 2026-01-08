import { useState } from "react";
import { Link } from "react-router-dom";
import { useUIStore } from "../store/uiStore";
import logo from "/img/logo.png";

export default function Navbar() {
  const openModal = useUIStore((s) => s.openModal);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="navbar fixed top-0 z-50 bg-white/80 backdrop-blur shadow h-16 sm:h-20 lg:h-25 p-4 sm:p-6 lg:p-10">
      <div className="navbar-start p-2 sm:p-4">
        <Link to="/">
          <img src={logo} className="h-10 sm:h-12 lg:h-14 ml-2 sm:ml-4" />
        </Link>
      </div>

      <div className="navbar-end gap-3 sm:gap-5 lg:gap-7 mr-2 sm:mr-4 lg:mr-6">
        <a
          href="#features"
          className="hidden md:flex hover:text-[#5ec576] text-sm sm:text-base"
        >
          Features
        </a>
        <a
          href="#operations"
          className="hidden md:flex hover:text-[#5ec576] text-sm sm:text-base"
        >
          Operations
        </a>
        <a
          href="#testimonials"
          className="hidden md:flex hover:text-[#5ec576] text-sm sm:text-base"
        >
          Testimonials
        </a>

        <button
          onClick={openModal}
          className="btn bg-[#5ec576] border-none rounded-full text-xs sm:text-sm lg:text-base px-3 sm:px-4 lg:px-6"
        >
          Open account
        </button>

        {/* Hamburger Menu Button */}
        <button onClick={toggleMenu} className=" btn btn-ghost btn-circle">
          <svg
            className="swap-off fill-current"
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 512 512"
          >
            <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
          </svg>
        </button>
      </div>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg ">
          <ul className="menu menu-vertical p-4">
            <li>
              <Link to="/" onClick={toggleMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={toggleMenu}>
                About
              </Link>
            </li>
            <li>
              <Link to="/pricing" onClick={toggleMenu}>
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/terms-of-use" onClick={toggleMenu}>
                Terms of Use
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" onClick={toggleMenu}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/careers" onClick={toggleMenu}>
                Careers
              </Link>
            </li>
            <li>
              <Link to="/blog" onClick={toggleMenu}>
                Blog
              </Link>
            </li>
            <li>
              <Link to="/contact-us" onClick={toggleMenu}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
