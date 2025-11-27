import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";

export default function Footer() {

  return (
    <footer className="relative text-white overflow-hidden" style={{ background: "linear-gradient(to bottom right, #192717, #13401a)" }}>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-700 rounded-full filter blur-3xl animate-float1"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-900 rounded-full filter blur-3xl animate-float2"></div>
        <div className="absolute bottom-10 left-1/2 w-48 h-48 bg-green-600 rounded-full filter blur-3xl animate-float3"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">

          <div className="group">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition duration-500">
                <img
                className="block h-8 w-auto text-green-600 transition-transform duration-300 ease-in-out group-hover:rotate-12 group-hover:scale-110"
                src="https://tailwindflex.com/images/logo.svg"
                alt="Logo"
                aria-hidden="true"
                />
              </div>
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-green-700">
                <span className="text-white">Green</span>Nest
              </h2>
            </div>
            <p className="text-gray-300 mb-6">
              Growing your green space, one plant at a time.
            </p>

            {/* Social media icons */}
            <div className="flex space-x-4">
                <a className="w-10 h-10 rounded-full bg-green-900 flex items-center justify-center hover:bg-green-700 hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300" href="#">
                    <FaFacebookF />
                </a>
                <a className="w-10 h-10 rounded-full bg-green-900 flex items-center justify-center hover:bg-green-700 hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300" href="#">
                    <FaInstagram />
                </a>
              <a className="w-10 h-10 rounded-full bg-green-900 flex items-center justify-center hover:bg-green-700 hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300" href="#">
                <FaPinterestP />
              </a>
            </div>
          </div>

            <div>
                <h3 className="text-lg font-semibold mb-6 relative inline-block group">
                    <span className="relative z-10">Quick Links</span>
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                </h3>
                <ul className="space-y-3">
                    <li>
                    <a className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300 flex items-center" href="#">
                        <span className="w-1 h-1 bg-green-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition duration-300"></span>
                        About
                    </a>
                    </li>
                    <li>
                    <a className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300 flex items-center" href="#">
                        <span className="w-1 h-1 bg-green-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition duration-300"></span>
                        Contact
                    </a>
                    </li>
                    <li>
                    <a className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300 flex items-center" href="#">
                        <span className="w-1 h-1 bg-green-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition duration-300"></span>
                        Privacy Policy
                    </a>
                    </li>
                </ul>
            </div>


          <div>
            <h3 className="text-lg font-semibold mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-green-700/20 rounded-full flex items-center justify-center animate-pulse">
                    <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-gray-300">Email</p>
                  <a href="mailto:contact@greennest.com" className="text-white hover:text-green-400 transition">contact@greennest.com</a>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-green-700/20 rounded-full flex items-center justify-center animate-pulse" style={{animationDelay: "0.2s"}}>
                    <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-gray-300">Phone</p>
                  <a href="tel:+1234567890" className="text-white hover:text-green-400 transition">+1 234 567 890</a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Stay Updated</h3>
            <p className="text-gray-300 mb-4">Subscribe to our newsletter for latest plant tips.</p>
            <form className="mt-4">
              <div className="relative">
                <input type="email" placeholder="Your email" className="w-full bg-green-900 border border-green-800 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder-gray-400 text-white" />
                <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-500 hover:bg-green-600 text-white rounded-lg px-4 py-1 transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-green-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
                &copy; <span className="text-green-400">2025</span> GreenNest. All rights reserved.
            </p>
            <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white transition">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-white transition">Cookies</a>
            </div>
        </div>
      </div>

      <div className="orb absolute w-64 h-64 rounded-full bg-gradient-to-r from-green-500/10 to-green-700/10 filter blur-3xl pointer-events-none"></div>

      <style>{`
        @keyframes float1 {0%,100%{transform:translate(0,0);}50%{transform:translate(20px,20px);}}
        @keyframes float2 {0%,100%{transform:translate(0,0);}50%{transform:translate(-15px,15px);}}
        @keyframes float3 {0%,100%{transform:translate(0,0);}50%{transform:translate(0,-20px);}}
        .animate-float1 { animation: float1 8s ease-in-out infinite; }
        .animate-float2 { animation: float2 10s ease-in-out infinite; }
        .animate-float3 { animation: float3 12s ease-in-out infinite; }
        .orb { transform: translate(-50%, -50%); opacity: 0.3; transition: transform 0.1s ease-out; }
      `}</style>
    </footer>
  );
}