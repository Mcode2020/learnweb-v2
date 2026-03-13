import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SignUp = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add basic password validation logic before submission
    if(formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Handle sign up logic here
    console.log('Signing up with:', formData);
  };

  return (
    <>
      <Header />
      
      {/* pt-20 offsets the fixed Header */}
      <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-[#fffdfa] selection:bg-[#a65d53] selection:text-white">
        
        {/* Main container with flex centering and vertical padding for accurate spacing */}
        <main className="flex flex-col items-center justify-center flex-1 w-full px-6 py-20 mx-auto md:py-28 lg:py-32">
          
          {/* Sign Up Card Wrapper */}
          <div className="w-full max-w-[540px] bg-white border border-slate-200 shadow-2xl shadow-slate-200/50 rounded-[2rem] p-8 sm:p-12">
            
            {/* Header */}
            <div className="mb-10 text-center">
              <h1 className="mb-3 text-3xl font-extrabold tracking-tight md:text-4xl text-slate-900">
                Create an account
              </h1>
              <p className="text-sm font-medium text-slate-500 sm:text-base">
                Join us and start mastering modern web development today.
              </p>
            </div>

            {/* Native Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name Fields (Grid) */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-bold text-slate-700" htmlFor="firstName">First Name</label>
                  <input 
                    type="text" 
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="John" 
                    className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all placeholder:text-slate-400"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-bold text-slate-700" htmlFor="lastName">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Doe" 
                    className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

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
                  placeholder="Create a strong password" 
                  className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all placeholder:text-slate-400"
                  required
                />
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block mb-2 text-sm font-bold text-slate-700" htmlFor="confirmPassword">Confirm Password</label>
                <input 
                  type="password" 
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Repeat your password" 
                  className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all placeholder:text-slate-400"
                  required
                />
              </div>

              {/* Terms and Conditions Checkbox */}
              <div className="flex items-start gap-3 pt-2">
                <input 
                  type="checkbox" 
                  id="terms" 
                  required
                  className="w-5 h-5 mt-0.5 border-slate-300 rounded text-[#a65d53] focus:ring-[#a65d53] cursor-pointer"
                />
                <label htmlFor="terms" className="text-sm font-medium leading-relaxed text-slate-600">
                  I agree to the{' '}
                  <Link to="/terms-and-conditions" className="font-bold text-[#a65d53] hover:text-[#8c4e45] transition-colors">Terms of Service</Link>
                  {' '}and{' '}
                  <Link to="/privacy-policy" className="font-bold text-[#a65d53] hover:text-[#8c4e45] transition-colors">Privacy Policy</Link>.
                </label>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full py-4 mt-6 text-lg font-bold text-white transition-all bg-[#a65d53] rounded-xl hover:bg-[#8c4e45] shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5 flex justify-center items-center gap-2 group"
              >
                Create Account <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </button>

            </form>

            {/* Login Link */}
            <p className="mt-10 text-sm font-medium text-center text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-[#a65d53] hover:text-[#8c4e45] transition-colors">
                Log in
              </Link>
            </p>

          </div>

        </main>
      </div>

      <Footer />
    </>
  );
};

export default SignUp;