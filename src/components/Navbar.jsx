import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-black px-6 md:px-20 py-6">
        <div className="flex justify-between items-center text-white">
          <h1 className="text-3xl font-bold">Fitband</h1>

          {/* desktop menu */}
          <ul className="hidden md:flex text-2xl space-x-10">
            <li><a href="#hero">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#Pricing">Pricing</a></li>
          </ul>

          <Link to="/" className="hidden md:block text-xl">
            Sign Up
          </Link>

          {/* hamburger */}
          <button
            className="md:hidden flex flex-col space-y-1"
            onClick={() => setIsOpen(true)}
          >
            <span className="w-8 h-1 bg-white"></span>
            <span className="w-8 h-1 bg-white"></span>
            <span className="w-8 h-1 bg-white"></span>
          </button>
        </div>
      </nav>


      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Mobile */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black text-white z-50 transform transition-transform duration-300 
            ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-6 flex flex-col space-y-6 text-xl">

          <button
            className="self-end text-3xl"
            onClick={() => setIsOpen(false)}
          >
            x
          </button>

          <a href="#hero" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#features" onClick={() => setIsOpen(false)}>Features</a>
          <a href="#Pricing" onClick={() => setIsOpen(false)}>Pricing</a>

          <Link to="/" onClick={() => setIsOpen(false)}>
            Sign Up
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
