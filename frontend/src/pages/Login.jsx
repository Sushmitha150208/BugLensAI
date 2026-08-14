import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import api from "../api/api";

function Login() {

  const navigate = useNavigate();

  useEffect(() => {
    api.get("test/")
      .then((response) => {
        console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo Login
    navigate("/editor");
  };

  return (
    <div className="min-h-screen bg-[#EAEDF1] flex items-center justify-center px-6">

      <div className="bg-white rounded-3xl shadow-lg p-10 w-full max-w-md">

        <div className="text-center">

          <h1 className="text-3xl font-bold text-slate-800">
            Welcome Back
          </h1>

          <p className="text-slate-500 mt-2">
            Login to your BugLens AI account
          </p>

        </div>

        <form className="mt-8" onSubmit={handleLogin}>

          <div className="mb-5">

            <label className="block text-slate-700 mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <div className="mb-4">

            <label className="block text-slate-700 mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <div className="flex justify-end mb-6">

            <Link
              to="#"
              className="text-blue-600 hover:underline text-sm"
            >
              Forgot Password?
            </Link>

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Login
          </button>

        </form>

        <p className="text-center text-slate-500 mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-blue-600 font-medium hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;