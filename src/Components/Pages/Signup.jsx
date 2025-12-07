import React from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 mt-10">

      <img
        src="/images/Side Image.png"
        alt="Signup"
        className="rounded-xl"
      />

      <div>
        <h2 className="text-3xl font-bold mb-3">Create an account</h2>
        <p className="text-gray-600 mb-6">Enter your details below</p>

        <form className="space-y-4">
          <input type="text" placeholder="Name" className="border w-full p-3 rounded" />
          <input type="email" placeholder="Email or Phone Number" className="border w-full p-3 rounded" />
          <input type="password" placeholder="Password" className="border w-full p-3 rounded" />

          <button className="w-full bg-red-500 text-white p-3 rounded">
            Create Account
          </button>

          <button className="w-full border p-3 rounded flex items-center justify-center gap-2">
            <img src="/images/Icon-Google.png" className="w-5" /> Sign up with Google
          </button>

          <p className="text-center text-gray-600">
            Already have an account? <Link to="/login" className="text-black underline">Log in</Link>
          </p>
        </form>

      </div>
    </div>
  );
};

export default SignUp;
