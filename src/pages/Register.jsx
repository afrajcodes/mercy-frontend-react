import { Link } from "react-router-dom";
import { HeartPulse, User, Mail, Lock, Phone } from "lucide-react";

function Register() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-xl p-8 md:p-12 rounded-3xl shadow-xl">

        <div className="text-center mb-8">

          <HeartPulse size={45} className="mx-auto text-teal-600" />

          <h1 className="text-3xl font-bold mt-4">
            Create Account
          </h1>

          <p className="text-slate-500 mt-2">
            Join MERCY Hospital patient community.
          </p>

        </div>

        <form className="space-y-5">

          <div>
            <label className="font-semibold text-sm">Full Name</label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <User size={20} className="text-slate-400" />

              <input
                type="text"
                required
                placeholder="Enter your full name"
                className="w-full p-4 outline-none"
              />
            </div>
          </div>


          <div>
            <label className="font-semibold text-sm">Email Address</label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <Mail size={20} className="text-slate-400" />

              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full p-4 outline-none"
              />
            </div>
          </div>


          <div>
            <label className="font-semibold text-sm">Phone Number</label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <Phone size={20} className="text-slate-400" />

              <input
                type="tel"
                required
                placeholder="Enter phone number"
                className="w-full p-4 outline-none"
              />
            </div>
          </div>


          <div>
            <label className="font-semibold text-sm">Password</label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <Lock size={20} className="text-slate-400" />

              <input
                type="password"
                required
                minLength={8}
                placeholder="Create password"
                className="w-full p-4 outline-none"
              />
            </div>
          </div>


          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold hover:bg-teal-700 transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-slate-500 mt-7">
          Already have an account?

          <Link to="/login" className="text-teal-600 font-bold ml-2">
            Sign In
          </Link>
        </p>

        <Link to="/" className="block text-center text-sm text-slate-400 mt-5">
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}

export default Register;