import { Link } from "react-router-dom";

function Navbar() {
  return (
   <nav className="w-full bg-[#EAEDF1]">
   <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        {/* Logo */}

        <Link to="/" className="text-3xl font-bold text-slate-800">
          🛡️ BugLens <span className="text-blue-600">AI</span>
        </Link>

        {/* Menu */}

        <div className="hidden md:flex items-center gap-10 text-slate-600 font-medium">

          <a href="#features" className="hover:text-blue-600 transition">
            Features
          </a>

          <a href="#about" className="hover:text-blue-600 transition">
            About
          </a>

          <a href="#contact" className="hover:text-blue-600 transition">
            Contact
          </a>

        </div>

        {/* Buttons */}

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="text-slate-700 hover:text-blue-600 font-medium"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition"
          >
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;