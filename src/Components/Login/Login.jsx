import React, { use, useRef, useState } from "react";
import { TbEye, TbEyeClosed } from "react-icons/tb";
import { NavLink, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { Flip, toast, ToastContainer } from "react-toastify";

const Login = () => {
    const { googleSignIn, signInUser, forgotPassword } = use(AuthContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [seePassword, setSeePassword] = useState(false);
    const [isEmailSend, setIsEmailSend] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const formRef = useRef(null);

    const forgotPasswordModal = useRef(null);

    const handleGoogleSignIn = () => {
      googleSignIn()
      .then(result => {
        console.log(result.user);
        navigate(location.state?.from?.pathname || '/');
      })
      .catch(error => {
        console.log(error);
        toast.error("Something is wrong. try again!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Flip,
        });
      return;
      })
    }

    const handleLogin = (e) => {
      e.preventDefault();

      if(!email || !password){
        alert("Please fill in all fields");
        return;
      }

      const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if(!passwordPattern.test(password)){
      toast.error("Password isn't valid. try again!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Flip,
        });
      return;
    }

    e.target.loginBtn.disabled = true;
    e.target.loginBtn.innerText = "Logging in...";
    
    signInUser(email, password)
    .then(result => {
      const loggedInUser = result.user;
      console.log(loggedInUser);

      navigate(location.state?.from?.pathname || '/');
      e.target.reset();
    })
    .catch(error => {
      console.log(error);
      toast.error("Something is wrong. try again!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Flip,
        });
      return;
    })
    .finally (()=>{
      e.target.loginBtn.disabled = false;
      e.target.loginBtn.innerText = "Log In";
    })
    };


    const handleForgotPassword = () => {
      setIsEmailSend(false);
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast.warn("Please enter your email address to reset password.", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Flip,
        });
        return;
      }

      forgotPasswordModal.current.showModal();

      forgotPassword(email)
      .then(() => {
        setIsEmailSend(true);
      })
      .catch(error => {
        console.log(error);
        toast.error("Something is wrong. try again!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Flip,
        });
      return;
      })
      .finally(() => {
          setEmail("");     
          setPassword("");
          setSeePassword(false);
        formRef.current.reset();
      });
    }


  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-gray-100 font-sans">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white shadow-2xl rounded-3xl overflow-hidden">

        {/* Side Shoe Image */}
    <div className="hidden md:flex flex-col justify-between p-10 relative 
        bg-gradient-to-b from-[#0f3d21] via-[#165c2c] to-[#0f3d21] text-white overflow-hidden">

      {/* Soft spotlight effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 via-transparent to-transparent pointer-events-none"></div>

      {/* Decorative glow circle */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-green-600/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-green-700/20 rounded-full blur-3xl"></div>

      {/* Branding */}
      <div className="relative z-10">
        <h1 className="text-5xl font-extrabold tracking-tight">
          <span className="text-green-500">Green</span>Nest
        </h1>

        <p className="text-green-100 mt-4 text-lg leading-relaxed max-w-sm">
          Nurture nature inside your home with beautiful indoor plants, curated for a fresh & calming lifestyle.
        </p>
      </div>

  {/* Illustration */}
  <div className="relative z-10 flex justify-center mt-10">
    <img
      src={'src/assets/tree-planting.png'}
      alt="Plant Decoration"
      className="w-md drop-shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
    />
  </div>
</div>



        {/* Login Form */}
        <div className="p-10 sm:p-16 flex flex-col justify-center bg-white">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-8">
            <span className="text-green-700">Log in</span> to your account
          </h2>

          <form ref={formRef} onSubmit={handleLogin} className="space-y-6">
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email address"
                className="peer w-full border-b-2 border-gray-300 placeholder-transparent focus:outline-none focus:border-green-500 text-gray-900 py-3 px-1"
              />
              <label
                htmlFor="email"
                className={`
                  absolute left-1 text-gray-500 transition-all 
                  ${email ? "-top-2 text-sm" : "top-3.5 text-base"} 
                  peer-focus:-top-2 peer-focus:text-sm select-none
                `}
              >
                Email address
              </label>
            </div>

            {/* Password */}
            <div className="relative">
              <div className="flex items-center w-full border-b-2 focus-within:border-green-500 border-gray-300">
                <input
                type={ seePassword ? "text" : "password" }
                name="password"
                id="password"
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Password"
                className="peer w-full placeholder-transparent focus:outline-none text-gray-900 py-3 px-1"
              />
              { seePassword? <TbEye size={22} onClick={() => setSeePassword(!seePassword)} /> : <TbEyeClosed size={22} onClick={() => setSeePassword(!seePassword)} />}
              </div>
              <label
                htmlFor="password"
                className={`
                  absolute left-1 text-gray-500 transition-all 
                  ${password ? "-top-2 text-sm" : "top-3.5 text-base"} 
                  peer-focus:-top-2 peer-focus:text-sm select-none`}>
                Password
              </label>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between text-sm">
              <a onClick={handleForgotPassword} className="text-green-600 cursor-pointer select-none hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              name="loginBtn"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition duration-300 shadow-lg"
            >
              Log In
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="text-gray-400 text-sm">OR</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          {/* Social Logins */}
          <div className="flex flex-col gap-4">
            <button onClick={handleGoogleSignIn} className="group h-12 px-6 border-2 border-gray-300 rounded-xl transition duration-300 hover:border-green-700 focus:bg-blue-50 active:bg-blue-100">
                <div className="relative flex items-center space-x-4 justify-center">
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="absolute left-0 w-5" alt="google logo" />
                    <span className="block w-max font-semibold tracking-wide text-black text-sm transition duration-300 group-hover:text-green-700 sm:text-base">
                        Log in with Google
                    </span>
                </div>
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Don’t have an account?{" "}
            <NavLink to={'/signup'} className="text-green-700 hover:underline">
              Sign up
            </NavLink>
          </p>
        </div>
      </div>

<dialog ref={forgotPasswordModal} className="modal">
  <div className="modal-box space-y-4">
    
    {/* Title */}
    <h3 className="font-bold text-xl text-gray-800">
      {isEmailSend ? "Email Sent" : "Please Wait"}
    </h3>

    {/* Message */}
    {isEmailSend ? (
      <p className="text-gray-600 leading-relaxed">
        We’ve sent a password reset link to your email.<br/>
        Please check your inbox to continue resetting your password.
      </p>
    ) : (
      <div className="flex flex-col justify-center items-center py-3">
        <span className="loading loading-spinner w-12 text-green-600 loading-xl"></span>        

        <p className="mt-4 text-sm text-gray-500">
          Sending reset email…
        </p>
      </div>
    )}

    {/* Footer Button */}
    <div className="modal-action">
      <form method="dialog">
        <button className="btn btn-success bg-green-600 text-white px-6">
          {isEmailSend ? "Done" : "Close"}
        </button>
      </form>
    </div>

  </div>
</dialog>
<ToastContainer></ToastContainer>

    </div>
  );
}

export default Login;