import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ArrowRight, ArrowLeft, Mail, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle the password reset API call here
    console.log('Requesting password reset for:', email);
    setIsSubmitted(true);
  };

  return (
    <>
      <Header />
      
      {/* pt-20 offsets the fixed Header */}
      <div className="flex flex-col min-h-screen pt-20 font-sans text-slate-900 bg-[#fffdfa] selection:bg-[#a65d53] selection:text-white">
        
        {/* Main container with flex centering and vertical padding for accurate spacing */}
        <main className="flex flex-col items-center justify-center flex-1 w-full px-6 py-20 mx-auto md:py-28 lg:py-32">
          
          {/* Reset Password Card Wrapper */}
          <div className="w-full max-w-[480px] bg-white border border-slate-200 shadow-2xl shadow-slate-200/50 rounded-[2rem] p-8 sm:p-12">
            
            {!isSubmitted ? (
              <>
                {/* Header */}
                <div className="mb-10 text-center">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-[#a65d53]/10 rounded-2xl border border-[#a65d53]/20">
                    <Mail className="w-8 h-8 text-[#a65d53]" />
                  </div>
                  <h1 className="mb-3 text-3xl font-extrabold tracking-tight md:text-4xl text-slate-900">
                    Reset password
                  </h1>
                  <p className="text-sm font-medium text-slate-500 sm:text-base">
                    Enter your email address and we'll send you a link to reset your password.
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com" 
                      className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all placeholder:text-slate-400"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    className="w-full py-4 mt-6 text-lg font-bold text-white transition-all bg-[#a65d53] rounded-xl hover:bg-[#8c4e45] shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5 flex justify-center items-center gap-2 group"
                  >
                    Send Reset Link <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                  </button>

                </form>
              </>
            ) : (
              /* Success State */
              <div className="text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-50 rounded-full border border-green-100">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900">
                  Check your inbox
                </h2>
                <p className="mb-8 text-base font-medium leading-relaxed text-slate-500">
                  We've sent a password reset link to <strong className="text-slate-800">{email}</strong>. Please check your email and follow the instructions.
                </p>
                
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-sm font-bold text-[#a65d53] hover:text-[#8c4e45] transition-colors"
                >
                  Didn't receive the email? Click to resend.
                </button>
              </div>
            )}

            {/* Back to Login Link */}
            <div className="mt-10 text-center">
              <Link to="/login" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors group">
                <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Back to log in
              </Link>
            </div>

          </div>

        </main>
      </div>

      <Footer />
    </>
  );
};

export default ResetPassword;