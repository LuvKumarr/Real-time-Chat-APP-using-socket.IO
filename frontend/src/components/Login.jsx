import React, {useState} from "react";
import { Link,useNavigate } from "react-router-dom"; // 👈 Add this
import axios from "axios";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setAuthUser } from "../redux/userSlice";

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [user, setUser] = useState({
        username: "",
        password: "",
      });
      
      const onSubmitHandler = async (e) => {
        e.preventDefault();        //taki submit krn e par refresh na ho
        try {
      console.log(user);
      const res = await axios.post(
        `http://localhost:8080/api/v1/user/login`,
        user,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
        navigate("/");     //isme res aya hi nhi hai jo kuchh toast se pop up krwayge
        console.log(res.data);
        dispatch(setAuthUser(res.data));
      
    } catch (error) {      //agr username ya pass glt hai
      console.log(error);
      toast.error(error.response.data.message);   //jo bhi message me hoga usko as pop up dega (eg.invalid)
    }
        setUser({                  //submit krne ke baad sara fields empty ho jyga
        username: "",
        password: "",
        })
      };
  return (
    <div className="h-screen w-full flex items-center justify-center">
      {/* Glass Card */}
      <div className="w-[350px] p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <h1 className="text-2xl font-extrabold text-center text-white mb-6 tracking-wide">
          Log in
        </h1>

        {/* Form */}
        <form onSubmit={onSubmitHandler} className="flex flex-col space-y-4">
          <input 
            value={user.username}
            onChange={(e) => setUser({...user , username: e.target.value})}
            type="text"
            placeholder="Username"
            className="p-2.5 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_10px_#6366f1] transition"
          />
          <input 
            value={user.password}
            onChange={(e) => setUser({...user , password: e.target.value})}
            type="password"
            placeholder="Password"
            className="p-2.5 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_10px_#6366f1] transition"
          />

          

          {/* Button */}
          <button
            type="submit"
            className="p-3 rounded-xl w-full font-semibold text-gray-900
                       bg-gradient-to-r from-gray-200 to-gray-400
                       hover:from-gray-300 hover:to-gray-500
                       transition shadow-inner"
          >
            Log in
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-5">
          Don't have an account?{" "}
          <Link className="text-indigo-400 hover:underline" to="/signup" >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
