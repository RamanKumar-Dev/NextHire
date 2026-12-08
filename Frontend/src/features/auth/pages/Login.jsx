import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

function Login() {
  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin(email, password);
    navigate("/");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="mx-auto w-full max-w-sm rounded-md border border-blue-300 p-4">
        <div className="flex animate-pulse space-x-4">
          <div className="size-10 rounded-full bg-gray-200"></div>
          <div className="flex-1 space-y-6 py-1">
            <div className="h-2 rounded bg-gray-200"></div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 h-2 rounded bg-gray-200"></div>
                <div className="col-span-1 h-2 rounded bg-gray-200"></div>
              </div>
              <div className="h-2 rounded bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-4 py-4 text-white flex flex-col items-center justify-center ">
      <div className="mx-auto max-w-md w-96 box-content rounded-4xl p-6  bg-linear-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90%">
        <h1 className="underline text-3xl font-bold justify-self-center mb-7">
          Login
        </h1>
        <form className="flex flex-col" onSubmit={handleSubmit}>
          <div className="mb-4 mt-3 flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="rounded-2xl border border-gray-300 px-3 py-2 bg-white text-black placeholder:text-gray-400"
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2 mt-3">
            <label htmlFor="password">Password</label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="rounded-2xl border border-gray-300 px-3 py-2 bg-white text-black placeholder:text-gray-400"
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>
          <button
            className="rounded-2xl cursor-pointer bg-pink-600 ml-6 mx-4 my-4 px-8 py-4 font-semibold hover:bg-pink-500 gap-2 active:scale-110"
            type="submit"
          >
            Login
          </button>
        </form>
        <div className="mt-4 text-center">
          <p>
            Don't have an account?{" "}
            <Link to="/register" className="text-pink-600 hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;
