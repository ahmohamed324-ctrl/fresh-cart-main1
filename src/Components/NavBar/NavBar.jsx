import React, { useState, useContext, useEffect } from "react";
import { Link,NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/freshcart-logo.svg";
import { UserContext } from "../../Context/UserContext";
import { cartContext } from "../../Context/CartContext";
export default function NavBar() {
  const { setToken, token } = useContext(UserContext);
  const { numOfCartItems, getCart } = useContext(cartContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  let redirect = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    redirect("/login");
  }

  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  useEffect(() => {
    if (token) {
      getCart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <nav className="bg-gray-200 fixed top-0 end-0 start-0 border-gray-200 z-50">
      <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
        {/* Logo */}
        <div className="flex items-center gap-5">
          <NavLink
            to="/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img src={logo} className="h-8" alt="FreshCart Logo" />
          </NavLink>
          {/* Desktop Navigation */}
          {token && (
            <ul className="hidden md:flex gap-5 text-gray-700 font-medium">
              <li>
                <NavLink to="/" className="hover:text-gray-900">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/cart" className="hover:text-gray-900 relative">
                  Cart
                  {numOfCartItems > 0 && (
                    <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-red-600 text-white">
                      {numOfCartItems}
                    </span>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className="hover:text-gray-900">
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/brands" className="hover:text-gray-900">
                  Brands
                </NavLink>
              </li>
              <li>
                <NavLink to="/categories" className="hover:text-gray-900">
                  Categories
                </NavLink>
              </li>
            </ul>
          )}
        </div>

        {/* Desktop Auth Links (social icons removed) */}
        <div className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
          {token ? (
            <button
              onClick={logout}
              className="text-sm text-gray-600 font-semibold hover:text-gray-900 hover:underline"
            >
              Logout
            </button>
          ) : (
            <>
              <NavLink
                to="/login"
                className="text-sm text-gray-600 hover:text-gray-900 hover:underline"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="text-sm text-gray-600 hover:text-gray-900 hover:underline"
              >
                Register
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 hover:text-gray-900"
        >
          <i className={`fas fa-${isMenuOpen ? "times" : "bars"} text-xl`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden ${isMenuOpen ? "block" : "hidden"}`}>
        <ul className="flex flex-col px-4 py-2 bg-gray-200">
          <li className="py-2">
            <NavLink to="/" className="block text-gray-700 hover:text-gray-900">
              Home
            </NavLink>
          </li>
          {token && (
            <>
              <li className="py-2">
                <NavLink
                  to="/cart"
                  className="block text-gray-700 hover:text-gray-900 relative"
                >
                  Cart
                  {numOfCartItems > 0 && (
                    <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-red-600 text-white">
                      {numOfCartItems}
                    </span>
                  )}
                </NavLink>
              </li>
              <li className="py-2">
                <NavLink
                  to="/products"
                  className="block text-gray-700 hover:text-gray-900"
                >
                  Products
                </NavLink>
              </li>
              <li className="py-2">
                <NavLink
                  to="/brands"
                  className="block text-gray-700 hover:text-gray-900"
                >
                  Brands
                </NavLink>
              </li>
              <li className="py-2">
                <button
                  className="block text-gray-600 hover:text-gray-900 cursor-pointer"
                  onClick={logout}
                >
                  Logout
                </button>
              </li>
            </>
          )}
          {!token && (
            <>
              <li className="py-2">
                <NavLink
                  to="/login"
                  className="block text-gray-600 hover:text-gray-900"
                >
                  Login
                </NavLink>
              </li>
              <li className="py-2">
                <NavLink
                  to="/register"
                  className="block text-gray-600 hover:text-gray-900"
                >
                  Register
                </NavLink>
              </li>
            </>
          )}
          {/* Social icons removed from mobile menu */}
        </ul>
      </div>
    </nav>
  );
}
