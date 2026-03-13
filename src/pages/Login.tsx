import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Logging in with:', formData);
  };

  return (
    <>
      <Header />
      
      {/* pt-20 offsets the fixed Header */}
      <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-[#fffdfa] selection:bg-[#a65d53] selection:text-white">
        
        {/* Main container with flex centering and vertical padding for accurate spacing */}
        <main className="flex flex-col items-center justify-center flex-1 w-full px-6 py-20 mx-auto md:py-28 lg:py-32">
          
          {/* Login Card Wrapper */}
          <div className="w-full max-w-[480px] bg-white border border-slate-200 shadow-2xl shadow-slate-200/50 rounded-[2rem] p-8 sm:p-12">
            
            {/* Header */}
            <div className="mb-10 text-center">
              <h1 className="mb-3 text-3xl font-extrabold tracking-tight md:text-4xl text-slate-900">
                Welcome back
              </h1>
              <p className="text-sm font-medium text-slate-500 sm:text-base">
                Please enter your details to access your account and continue learning.
              </p>
            </div>

            {/* Native Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Email Field */}
              <div>
                <label className="block mb-2 text-sm font-bold text-slate-700" htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com" 
                  className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all placeholder:text-slate-400"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block mb-2 text-sm font-bold text-slate-700" htmlFor="password">Password</label>
                <input 
                  type="password" 
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••" 
                  className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all placeholder:text-slate-400"
                  required
                />
              </div>

              {/* Remember Me & Reset Password Row */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    id="remember" 
                    className="w-5 h-5 border-slate-300 rounded text-[#a65d53] focus:ring-[#a65d53] cursor-pointer"
                  />
                  <label htmlFor="remember" className="text-sm font-medium cursor-pointer text-slate-600">
                    Keep me logged in
                  </label>
                </div>
                
                    <Link to="/reset-password" className="font-bold text-[#a65d53] hover:text-[#8c4e45] transition-colors font-bold text-sm">Forgot your password?</Link>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full py-4 mt-6 text-lg font-bold text-white transition-all bg-[#a65d53] rounded-xl hover:bg-[#8c4e45] shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5 flex justify-center items-center gap-2 group"
              >
                Log in <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </button>

            </form>

            {/* Sign Up Link */}
            <p className="mt-10 text-sm font-medium text-center text-slate-500">
              Don't have an account?{' '}
              <Link to="/signup" className="font-bold text-[#a65d53] hover:text-[#8c4e45] transition-colors">
                Create a account
              </Link>
            </p>

            <p className="text-sm font-medium text-slate-500 sm:text-base">
            
            </p>

          </div>

        </main>
      </div>

      <Footer />
    </>
  );
};

export default Login;