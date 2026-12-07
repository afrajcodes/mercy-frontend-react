import { useState } from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Mail, Lock, ArrowRight } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login UI completed! Backend authentication will be connected later.");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* LEFT SIDE */}

      <div className="hidden lg:flex bg-slate-950 text-white flex-col justify-between p-14">

        <div className="flex items-center gap-3">
          <HeartPulse size={35} className="text-teal-400" />
          <h1 className="text-3xl font-bold">
            MERCY<span className="text-teal-400">.</span>
          </h1>
        </div>

        <div>
          <p className="text-teal-400 font-semibold tracking-widest">
            YOUR HEALTH, OUR PRIORITY
          </p>

          <h2 className="text-5xl font-bold leading-tight mt-6">
            Welcome Back To Better Healthcare.
          </h2>

          <p className="text-slate-400 mt-6 leading-8">
            Access your healthcare dashboard, manage appointments
            and stay connected with our medical professionals.
          </p>
        </div>

        <p className="text-slate-500 text-sm">
          © 2026 MERCY HOSPITAL. All rights reserved.
        </p>

      </div>


      {/* RIGHT SIDE */}

      <div className="flex items-center justify-center bg-slate-50 px-6 py-12">

        <div className="w-full max-w-md">

          <div className="lg:hidden text-center mb-10">
            <HeartPulse size={40} className="mx-auto text-teal-600" />
            <h1 className="text-3xl font-bold mt-3">
              MERCY.
            </h1>
          </div>

          <p className="text-teal-600 font-semibold text-sm">
            PATIENT PORTAL
          </p>

          <h2 className="text-4xl font-bold text-slate-900 mt-3">
            Welcome Back!
          </h2>

          <p className="text-slate-500 mt-3">
            Please enter your details to sign in.
          </p>

          <form onSubmit={handleLogin} className="mt-9 space-y-6">

            <div>
              <label className="font-semibold text-sm">
                Email Address
              </label>

              <div className="flex items-center border border-slate-200 bg-white rounded-xl px-4 mt-2">
                <Mail className="text-slate-400" size={20} />

                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 outline-none bg-transparent"
                />
              </div>
            </div>


            <div>
              <label className="font-semibold text-sm">
                Password
              </label>

              <div className="flex items-center border border-slate-200 bg-white rounded-xl px-4 mt-2">
                <Lock className="text-slate-400" size={20} />

                <input
                  type="password"
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 outline-none bg-transparent"
                />
              </div>
            </div>


            <button
              type="submit"
              className="w-full flex justify-center items-center gap-3 bg-teal-600 text-white py-4 rounded-xl font-bold hover:bg-teal-700 transition"
            >
              Sign In
              <ArrowRight size={20} />
            </button>

          </form>

          <p className="text-center text-slate-500 mt-8">
            Don't have an account?

            <Link
              to="/register"
              className="text-teal-600 font-bold ml-2"
            >
              Create Account
            </Link>
          </p>

          <Link
            to="/"
            className="block text-center text-sm text-slate-400 mt-6 hover:text-teal-600"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;