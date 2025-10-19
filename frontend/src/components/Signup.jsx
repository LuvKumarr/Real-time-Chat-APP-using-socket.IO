import React, { useState } from "react";
import { Link,useNavigate} from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function Signup() {
  const [user, setUser] = useState({
    fullName: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });
  const navigate = useNavigate();
  const handleCheckbox = (gender) => {
    setUser({ ...user, gender });
  };
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      console.log(user);
      const res = await axios.post(
        `http://localhost:8080/api/v1/user/register`,
        user,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        navigate("/login")
        console.log(res);
        toast.success(res.data.message);
      }
    } catch (error) {
        toast.error(error.response.data.message);   //jo bhi message me hoga usko as pop up dega (eg.invalid)
      console.log(error);
    }

    setUser({
      //submit krne ke baad sara fields empty ho jyga
      fullName: "",
      username: "",
      password: "",
      confirmPassword: "",
      gender: "",
    });
  };
  return (
    <div className="h-screen w-full flex items-center justify-center">
      {/* Glass Card */}
      <div className="w-[350px] p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <h1 className="text-2xl font-extrabold text-center text-white mb-6 tracking-wide">
          Sign Up
        </h1>

        {/* Form */}
        <form onSubmit={onSubmitHandler} className="flex flex-col space-y-4">
          <input
            value={user.fullName}
            onChange={(e) => setUser({ ...user, fullName: e.target.value })}
            type="text"
            placeholder="Full Name"
            className="p-2.5 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_10px_#6366f1] transition"
          />
          <input
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            type="text"
            placeholder="Username"
            className="p-2.5 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_10px_#6366f1] transition"
          />
          <input
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            type="password"
            placeholder="Password"
            className="p-2.5 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_10px_#6366f1] transition"
          />
          <input
            value={user.confirmPassword}
            onChange={(e) =>
              setUser({ ...user, confirmPassword: e.target.value })
            }
            type="password"
            placeholder="Confirm Password"
            className="p-2.5 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_10px_#6366f1] transition"
          />

          {/* Gender */}
          <div className="flex justify-around text-gray-300 mt-1">
            <label className="flex items-center space-x-1 cursor-pointer">
              <input
                checked={user.gender === "male"}
                onChange={() => handleCheckbox("male")}
                type="checkbox"
                name="gender"
                value="male"
                className="accent-indigo-500 w-4 h-4"
              />
              <span className="text-sm">Male</span>
            </label>
            <label className="flex items-center space-x-1 cursor-pointer">
              <input
                checked={user.gender === "female"} //if checked then
                onChange={() => handleCheckbox("female")}
                type="checkbox"
                name="gender"
                value="female"
                className="accent-pink-500 w-4 h-4"
              />
              <span className="text-sm">Female</span>
            </label>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="p-3 rounded-xl w-full font-semibold text-gray-900
                       bg-gradient-to-r from-gray-200 to-gray-400
                       hover:from-gray-300 hover:to-gray-500
                       transition shadow-inner"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-5">
          Already have an account?{" "}
          <Link className="text-indigo-400 hover:underline" to="/login">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
