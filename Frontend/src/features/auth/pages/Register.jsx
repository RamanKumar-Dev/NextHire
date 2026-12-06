import React from "react";
import { Link } from "react-router";

function Register() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
  };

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
              className="rounded-2xl border border-gray-300 px-3 py-2 bg-white text-black placeholder:text-gray-400"
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
            />
          </div>
          <div className="mb-4 mt-3 flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              className="rounded-2xl border border-gray-300 px-3 py-2 bg-white text-black placeholder:text-gray-400"
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-6 flex flex-col gap-2 mt-3">
            <label htmlFor="password">Password</label>
            <input
              className="rounded-2xl border border-gray-300 px-3 py-2 bg-white text-black placeholder:text-gray-400"
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
            />
          </div>
          <button
            className="rounded-2xl cursor-pointer bg-pink-600 ml-6 mx-4 my-4 px-8 py-4 font-semibold hover:bg-pink-500 gap-2 active:scale-110"
            type="submit"
          >
            Register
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
