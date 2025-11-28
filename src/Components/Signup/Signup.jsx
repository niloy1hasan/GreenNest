import React, { use, useState } from "react";
import { TbEye, TbEyeClosed } from "react-icons/tb";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { updateProfile } from "firebase/auth";
import { Flip, toast, ToastContainer } from "react-toastify";

const Signup = () => {
  const { googleSignIn , createUser, setUser } = use(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [seePassword, setSeePassword] = useState(false);

  const handleGoogleSignIn = () => {
    googleSignIn()
    .then(result => {
      console.log(result.user);
      navigate('/');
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
  };

  const handleSignup = (e) => {
    e.preventDefault();
    
    if(!name || !photo || !email || !password){
      alert("Please fill in all fields");
      return;
    }


    if(e.target.checkbox.checked === false){
      toast.warn("Please accept the Terms and Conditions", {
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

    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if(!passwordPattern.test(password)){
      alert("Password must be at least 6 characters long and contain at least one uppercase and one lowercase letter.");
      return;
    }


    e.target.signupBtn.disabled = true;
    e.target.signupBtn.innerText = "Creating Account...";

    createUser(email, password)
    .then(result => {
      const createdUser = result.user;
      console.log(createdUser);

      const profile = {
        displayName: name,
        photoURL: photo
      }

      updateProfile(createdUser, profile)
      .then(() => {
        setUser({...createdUser, displayName: name, photoURL: photo});
      }).catch((error) => {
        console.log("Error updating user profile:", error);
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
      });

      navigate('/');
      e.target.reset();
    })
    .catch(error => {
      console.log(error);
      e.target.signupBtn.disabled = false;
      e.target.signupBtn.innerText = "Sign up";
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
    });
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-gray-100 font-sans">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white shadow-2xl rounded-3xl overflow-hidden">

        <div className="hidden md:flex flex-col justify-between p-10 relative 
            bg-gradient-to-b from-[#1d4b28] via-[#2b6e3a] to-[#1d4b28] text-white overflow-hidden">

          <div className="absolute inset-0 bg-gradient-to-tr from-green-300/10 via-transparent to-transparent pointer-events-none"></div>

          <div className="absolute -top-24 -right-24 w-80 h-80 bg-green-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-green-700/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h1 className="text-5xl font-extrabold tracking-tight">
              <span className="text-green-300">Green</span>Nest
            </h1>

            <p className="text-green-100 mt-4 text-lg leading-relaxed max-w-sm">
              Create your GreenNest account and start growing your indoor oasis today.
            </p>
          </div>

          <div className="relative z-10 flex justify-center mb-20">
            <img
              src={"src/assets/tree-planting2.png"}
              alt="Signup Illustration"
              className="w-120 drop-shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
            />
          </div>
        </div>

        <div className="p-10 sm:p-16 flex flex-col justify-center bg-white">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-8">
            <span className="text-green-700">Sign up</span> to create your account
          </h2>

          <form onSubmit={handleSignup} className="space-y-6">

            {/* Name */}
            <div className="relative">
              <input
                type="text"
                name="name"
                id="name"
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Full Name"
                className="peer w-full border-b-2 border-gray-300 placeholder-transparent focus:outline-none focus:border-green-600 text-gray-900 py-3 px-1"
              />
              <label
                htmlFor="name"
                className={`
                  absolute left-1 text-gray-500 transition-all 
                  ${name ? "-top-2 text-sm" : "top-3.5 text-base"} 
                  peer-focus:-top-2 peer-focus:text-sm select-none
                `}
              >
                Full Name
              </label>
            </div>

            {/* Photo URL */}
            <div className="relative">
              <input
                type="text"
                name="photo"
                id="photo"
                onChange={(e) => setPhoto(e.target.value)}
                required
                placeholder="Photo URL"
                className="peer w-full border-b-2 border-gray-300 placeholder-transparent focus:outline-none focus:border-green-600 text-gray-900 py-3 px-1"
              />
              <label
                htmlFor="photo"
                className={`
                  absolute left-1 text-gray-500 transition-all 
                  ${photo ? "-top-2 text-sm" : "top-3.5 text-base"} 
                  peer-focus:-top-2 peer-focus:text-sm select-none
                `}
              >
                Photo URL
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email address"
                className="peer w-full border-b-2 border-gray-300 placeholder-transparent focus:outline-none focus:border-green-600 text-gray-900 py-3 px-1"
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
              <div className="flex items-center w-full border-b-2 border-gray-300 focus-within:border-green-600">
                <input
                  type={seePassword ? "text" : "password"}
                  name="password"
                  id="password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Password"
                  className="peer w-full placeholder-transparent focus:outline-none text-gray-900 py-3 px-1"
                />
                {seePassword ? (
                  <TbEye size={22} onClick={() => setSeePassword(!seePassword)} />
                ) : (
                  <TbEyeClosed size={22} onClick={() => setSeePassword(!seePassword)} />
                )}
              </div>

              <label
                htmlFor="password"
                className={`
                  absolute left-1 text-gray-500 transition-all 
                  ${password ? "-top-2 text-sm" : "top-3.5 text-base"} 
                  peer-focus:-top-2 peer-focus:text-sm select-none
                `}
              >
                Password
              </label>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="checkbox" className="checkbox checked:bg-green-600 border border-green-600 text-white h-5 rounded-full w-5"/>
                <span className="text-gray-600">accept our <a className="text-green-600 hover:underline">Terms and Conditions</a></span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              name="signupBtn"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition duration-300 shadow-lg"
            >
              Sign up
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
                        Signup with Google
                    </span>
                </div>
            </button>
          </div>

          {/* Already have account */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <NavLink to={'/login'} className="text-green-600 hover:underline">
              Log in
            </NavLink>
          </p>
        </div>
      </div>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Signup;
