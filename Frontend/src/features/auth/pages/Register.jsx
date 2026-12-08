import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

function Register() {
  const navigate = useNavigate();

  const { loading, handleRegister } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await handleRegister({ username, email, password });
      navigate("/");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Registration failed");
    }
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
      <div className="mx-auto max-w-md w-96  box-content rounded-4xl p-6  bg-linear-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90%">
        <h1 className="underline text-3xl font-bold justify-self-center mb-7">
          Register
        </h1>
        <form className="flex flex-col" onSubmit={handleSubmit}>
          <div className="mb-4 mt-3 flex flex-col gap-2">
            <label htmlFor="username">Username</label>
            <input
              onChange={(e) => setUsername(e.target.value)}
              value={username}
              className="rounded-2xl border border-gray-300 px-3 py-2 bg-white text-black placeholder:text-gray-400"
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              required
            />
          </div>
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
          {error && <p className="text-center text-red-200" role="alert">{error}</p>}
          <button
            className="rounded-2xl cursor-pointer bg-pink-600 ml-6 mx-4 my-4 px-8 py-4 font-semibold hover:bg-pink-500 gap-2 active:scale-110"
            type="submit"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
        <div className="mt-4 text-center">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="text-pink-600 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;
