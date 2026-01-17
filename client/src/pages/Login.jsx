import React, {useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setToken, fetchUserCart } from "../redux/slices/authSlice";
import { setCart } from "../redux/slices/cartSlice";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [currentState, setCurrentState] = React.useState("Sign Up");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector(state => state.auth.token);
  const backendurl = import.meta.env.VITE_BACKEND_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const endpoint = currentState === "Sign Up" ? "/api/user/register" : "/api/user/login";
      const payload = currentState === "Sign Up" ? { name, email, password } : { email, password };
      
      const response = await axios.post(backendurl + endpoint, payload);
      
      if (response.data.success) {
        dispatch(setToken(response.data.token));
        
        // Fetch user cart after login
        const cartResponse = await dispatch(fetchUserCart(response.data.token));
        if (cartResponse.payload) {
          dispatch(setCart(cartResponse.payload));
        }
        
        toast.success(currentState === "Sign Up" ? "Account created successfully!" : "Welcome back!");
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };


   const handlecurrentstate = ()=>{
       
    if(currentState=="Login"){
      setCurrentState("Sign Up")
      setEmail("");
      setPassword("")
    }
    else{
       setCurrentState("Login")
      setEmail("");
      setPassword("")
    }
   }

  useEffect(() => {
    if(token){
      navigate("/")
    }
  }, [token, navigate]);



  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md lg:max-w-xl">
        {/* Card */}
        <div className="bg-white rounded-3xl border border-neutral-200/60 shadow-sm 
                        p-8 sm:p-12 lg:p-16">
          
          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl 
                         font-serif font-semibold text-center text-neutral-900 mb-2">
            {currentState}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg 
                        text-neutral-500 text-center mb-8 lg:mb-10">
            {currentState === "Sign Up"
              ? "Create an account to get started"
              : "Welcome back! Please sign in"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-7">
            {/* Name - only for Sign Up */}
            {currentState === "Sign Up" && (
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-xl border border-neutral-300 
                           px-4 py-3 lg:px-5 lg:py-4
                           text-base sm:text-lg lg:text-xl 
                           outline-none focus:border-neutral-900 transition"
              />
            )}

            {/* Email */}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-xl border border-neutral-300 
                         px-4 py-3 lg:px-5 lg:py-4
                         text-base sm:text-lg lg:text-xl
                         outline-none focus:border-neutral-900 transition"
            />

            {/* Password */}
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl border border-neutral-300 
                         px-4 py-3 lg:px-5 lg:py-4
                         text-base sm:text-lg lg:text-xl
                         outline-none focus:border-neutral-900 transition"
            />

            {/* Forgot Password - only for Login */}
            {currentState === "Login" && (
              <div className="text-right">
                <span className="text-sm lg:text-base text-neutral-500 
                                 cursor-pointer hover:text-neutral-900 hover:underline transition">
                  Forgot your password?
                </span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-full bg-neutral-900 
                         py-3.5 lg:py-4.5
                         text-base sm:text-lg lg:text-xl
                         font-semibold text-white 
                         hover:bg-neutral-800 transition cursor-pointer"
            >
              {currentState === "Sign Up" ? "Create Account" : "Login"}
            </button>
          </form>

          {/* Toggle */}
          <div className="mt-8 lg:mt-10 text-center 
                          text-sm sm:text-base lg:text-lg text-neutral-600">
            {currentState === "Sign Up" ? (
              <p>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => handlecurrentstate()}
                  className="font-semibold text-neutral-900 hover:underline cursor-pointer"
                >
                  Login
                </button>
              </p>
            ) : (
              <p>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => handlecurrentstate()}
                  className="font-semibold text-neutral-900 hover:underline cursor-pointer"
                >
                  Create one
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
