import { Link } from "react-router-dom";

/**
 * Navbar Component
 * Navigation bar with links to all pages
 */
function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link
            to="/"
            className="text-2xl font-bold hover:text-blue-200 transition-colors"
          >
            MERN Items
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-4">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              to="/add"
              className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-700 transition-colors duration-200"
            >
              Add Item
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
