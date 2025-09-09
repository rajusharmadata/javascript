import { useState } from "react";
import { Menu, X } from "lucide-react"; // Import icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-500 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-white text-2xl font-bold">MyLogo</div>

          {/* Menu for Large Screens */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-white hover:text-gray-200">Home</a>
            <a href="#" className="text-white hover:text-gray-200">About</a>
            <a href="#" className="text-white hover:text-gray-200">Services</a>
            <a href="#" className="text-white hover:text-gray-200">Contact</a>
          </div>

          {/* Hamburger Menu (Mobile) */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-600">
          <a href="#" className="block px-4 py-2 text-white hover:bg-blue-700">Home</a>
          <a href="#" className="block px-4 py-2 text-white hover:bg-blue-700">About</a>
          <a href="#" className="block px-4 py-2 text-white hover:bg-blue-700">Services</a>
          <a href="#" className="block px-4 py-2 text-white hover:bg-blue-700">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
