import React, { use, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { IoIosHelpCircleOutline, IoIosLogOut } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { BsFillQuestionCircleFill } from "react-icons/bs";

const Navbar = () => {
  const { user, logoutUser } = use(AuthContext);
  console.log(user);
  const logoutRef = useRef(null);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        logoutRef.current.checked = false;
        navigate('/login');
      })
      .catch((error) => {
        console.error("Error logging out:", error);
      });
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-[1700px] mx-auto px-2 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16">

          <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex-shrink-0 flex items-center">
              
            {/* logo */}
              <NavLink to={'/'} className="flex items-center gap-3 select-none group cursor-pointer">
                <img
                className="block h-8 w-auto text-green-600 transition-transform duration-300 ease-in-out group-hover:rotate-12 group-hover:scale-110"
                src="https://tailwindflex.com/images/logo.svg"
                alt="Logo"
                aria-hidden="true"
                />

                <span className="text-2xl font-extrabold tracking-tight transition-colors duration-300 ease-in-out group-hover:text-green-500">
                    Green<span className="text-green-700 group-hover:text-green-800">Nest</span>
                </span>
               </NavLink>
            </div>

            {/* Desktop Menu Items */}
            <div className="hidden lg:block sm:ml-6">
              <div className="flex space-x-4">
                <NavLink to={'/'} className="text-gray-900 select-none hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">
                  Home
                </NavLink>

                <div className="relative group">
                    <button className="text-gray-900 select-none hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium flex items-center">
                        Products
                        <svg
                        className="ml-1 h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        >
                        <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                        </svg>
                    </button>

                    {/* Mega Menu */}
                    <div className="absolute left-0 mt-2 w-screen max-w-3xl bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform -translate-x-1/4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6">
                        {/* Indoor Trees */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Indoor Trees</h3>
                            <ul className="space-y-3">
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Fiddle Leaf Fig</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Rubber Plant</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Money Tree</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Snake Plant</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Peace Lily</a></li>
                            </ul>
                        </div>

                        {/* Outdoor Trees */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Outdoor Trees</h3>
                            <ul className="space-y-3">
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Olive Tree</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Maple Tree</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Citrus Tree</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Cherry Blossom</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-green-600">Oak Tree</a></li>
                            </ul>
                        </div>

                        {/* Featured Trees */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Trees</h3>
                            <div className="bg-gray-100 p-4 rounded-lg">
                            <img
                                src="https://images.unsplash.com/photo-1642797577044-d3914f648180?q=80&w=390&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Featured Tree"
                                className="rounded-lg mb-3"
                            />
                            <h4 className="font-medium text-gray-900">Bonsai Collection</h4>
                            <p className="text-sm text-gray-600 mb-2">
                                Discover our hand-picked bonsai trees for home or office décor.
                            </p>
                            <a href="#" className="text-green-600 hover:text-green-800 text-sm font-medium">
                                Learn more →
                            </a>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>


                <NavLink to={'/plants'} className="text-gray-900 select-none hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">
                  Plants
                </NavLink>
                <NavLink to={'/my-profile'} className="text-gray-900 select-none hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">
                  My Profile
                </NavLink>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            {
              !user ? (
                <div className="hidden sm:flex sm:mr-3 lg-mr-0 sm:items-center">
              <NavLink to={'/login'} draggable='false' className="text-gray-900 hover:bg-gray-100 px-3 py-2 select-none rounded-md text-sm font-medium">
                Login
              </NavLink>
              <NavLink
                to={'/signup'} draggable='false'
                className="ml-4 bg-green-600 hover:bg-green-700 select-none text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Sign Up
              </NavLink>
            </div>
              ) : (
                <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-16 rounded-full border border-green-900 p-0.5">
          <img
            alt={user?.displayName || 'User Avatar'}
            src={user?.photoURL || "src/assets/profile-picture.png"}
            className="rounded-full w-16" />
        </div>
      </div>
      <div>
        <ul
        tabIndex="-1"
        className="menu border text border-black menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-auto p-2 shadow">
        
        <div className="flex gap-2.5 w-max items-center">
          <img src={user?.photoURL || "src/assets/profile-picture.png"} className="rounded-full h-10 w-10" alt="" />
          <div className="flex flex-col pr-2">
            <span className="font-medium select-none">{user.displayName || 'user'}</span>
            <span className="select-none text-[12px] text-gray-500">{user.email || 'example@gmail.com'}</span>
          </div>
        </div>
        <div className="my-2 h-px bg-zinc-200 dark:bg-zinc-200" />

        <li>
          <NavLink to={'/my-profile'}><CiUser size={18} /> My Profile</NavLink>
        </li>
        <li><a><IoSettingsOutline size={18} /> Settings</a></li>
        <div className="my-2 h-px bg-zinc-200 dark:bg-zinc-200" />
        <li><a><IoIosHelpCircleOutline size={18} /> Help &amp; Support</a></li>
        <li onClick={()=> {logoutRef.current.checked = 'true'; }}><a><IoIosLogOut size={18} /> Logout</a></li>
      </ul>
      </div>
    </div>
              )
            }

            {/* Mobile Button */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                <span className="sr-only">menu</span>
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>


        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-2 pt-2 pb-3 space-y-1" id="mobile-menu">
          <NavLink to={'/'} className="bg-gray-100 select-none text-gray-900 block px-3 py-2 rounded-md text-base font-medium">
            Home
          </NavLink>

          {/* Mobile Products Dropdown */}
          <div className="relative">
            <button
              className="w-full text-left text-gray-900 select-none hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium flex items-center justify-between"
              onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
            >
              Products
              <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {mobileDropdownOpen && (
              <div className="px-4 py-2">
                {/* Trees Category */}
                <div className="border-l-2 border-green-500 pl-2 mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Indoor Trees</h4>
                    <ul className="space-y-2">
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Fiddle Leaf Fig</a></li>
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Rubber Plant</a></li>
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Money Tree</a></li>
                    </ul>
                </div>

                <div className="border-l-2 border-green-500 pl-2 mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Outdoor Trees</h4>
                    <ul className="space-y-2">
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Olive Tree</a></li>
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Maple Tree</a></li>
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Citrus Tree</a></li>
                    </ul>
                </div>

                <div className="border-l-2 border-green-500 pl-2">
                    <h4 className="font-medium text-gray-900 mb-2">Featured Trees</h4>
                    <ul className="space-y-2">
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Bonsai Collection</a></li>
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Evergreen Selection</a></li>
                    <li><a href="#" className="text-gray-600 select-none hover:text-green-600 block">Exotic Trees</a></li>
                    </ul>
                </div>
                </div>

            )}
          </div>

          <NavLink to={'/plants'} className="text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium">
            Plants
          </NavLink>

          <NavLink to={'/my-profile'} className="text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium">
            My Profile
          </NavLink>

          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex items-center px-3 space-y-2 flex-col">
              <NavLink to={'/login'}
                className="block w-full text-center text-gray-900 bg-gray-100 px-3 py-2 rounded-md text-base font-medium"
              >
                Login
              </NavLink>
              <NavLink to={'/signup'}
                className="block w-full text-center bg-indigo-600 text-white px-3 py-2 rounded-md text-base font-medium"
              >
                Sign Up
              </NavLink>
            </div>
          </div>
        </div>
      )}


      <input ref={logoutRef} type="checkbox" id="logout_modal" className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box">
          <h3 className="text-lg font-bold flex gap-1.5 items-center"><BsFillQuestionCircleFill size={24} /> Confirm Logout</h3>
          <p className="py-4">Are you sure you want to logout? You will need to sign in again to access your account.</p>
          <div className="modal-action">
            <label htmlFor="logout_modal" className="btn">Stay Logged in</label>
            <label onClick={handleLogout} className="btn btn-error bg-red-600 hover:bg-red-700 text-white">Logout</label>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;