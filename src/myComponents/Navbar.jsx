import { HiChevronDown } from "react-icons/hi";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between bg-white px-6 py-4 shadow-md">
      <Link to="/" className="text-2xl font-extrabold text-blue-600">
        ResumeGenie
      </Link>

      <ul className="hidden space-x-6 text-gray-700 md:flex">
        <li>
          <Link to="/" className="font-medium hover:text-indigo-600">
            Home
          </Link>
        </li>
        <li className="group relative">
          <button type="button" className="flex items-center font-medium hover:text-indigo-600">
            Know More <HiChevronDown className="ml-1" />
          </button>

          <ul className="invisible absolute left-0 mt-2 w-40 rounded-md bg-white opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
            <li>
              <Link to="/contact" className="block px-4 py-2 hover:bg-gray-200">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/about" className="block px-4 py-2 hover:bg-gray-200">
                About Us
              </Link>
            </li>
          </ul>
        </li>
      </ul>

      <Link
        to="/login"
        className="rounded-lg border border-black bg-blue-700 px-4 py-2 text-white transition hover:bg-blue-500"
      >
        Log In
      </Link>
    </nav>
  );
};
