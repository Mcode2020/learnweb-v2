import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MyAccount = () => {
  const [activeTab, setActiveTab] = useState('payments');

  return (
    <>
      <Header />
      
      <div className="flex flex-col min-h-screen pt-20 font-sans text-slate-900 bg-[#fffdfa] selection:bg-[#a65d53] selection:text-white">
        
        {/* Main Content Layout */}
        <main className="flex-1 w-full max-w-[1200px] px-6 mx-auto py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            
            {/* =========================================
                LEFT SIDEBAR (Navigation)
            ========================================= */}
            <aside className="w-full md:w-64 shrink-0">
              <nav className="flex flex-col gap-2">
                <button
                  onClick={() => setActiveTab('payments')}
                  className={`w-full text-left px-6 py-4 font-bold rounded-xl transition-all ${
                    activeTab === 'payments' 
                      ? 'bg-[#a65d53] text-white shadow-[0_4px_14px_0_rgba(166,93,83,0.39)]' 
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-[#a65d53]/50'
                  }`}
                >
                  Payments
                </button>
                <button
                  onClick={() => setActiveTab('subscriptions')}
                  className={`w-full text-left px-6 py-4 font-bold rounded-xl transition-all ${
                    activeTab === 'subscriptions' 
                      ? 'bg-[#a65d53] text-white shadow-[0_4px_14px_0_rgba(166,93,83,0.39)]' 
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-[#a65d53]/50'
                  }`}
                >
                  My subscriptions
                </button>
                <button
                  onClick={() => setActiveTab('account')}
                  className={`w-full text-left px-6 py-4 font-bold rounded-xl transition-all ${
                    activeTab === 'account' 
                      ? 'bg-[#a65d53] text-white shadow-[0_4px_14px_0_rgba(166,93,83,0.39)]' 
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-[#a65d53]/50'
                  }`}
                >
                  Account Details
                </button>
                <button
                  onClick={() => window.location.href = '/'} 
                  className="w-full text-left px-6 py-4 font-bold rounded-xl transition-all bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-[#a65d53]/50"
                >
                  Logout
                </button>
              </nav>
            </aside>

            {/* =========================================
                RIGHT CONTENT AREA
            ========================================= */}
            <div className="flex-1 w-full bg-white border-2 rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl shadow-slate-200/50">
              
              {/* --- PAYMENTS TAB --- */}
              {activeTab === 'payments' && (
                <div className="animate-in fade-in duration-300">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                      <thead>
                        <tr className="border-b-2 border-slate-200">
                          <th className="py-4 pr-4 font-bold text-slate-900">Payments</th>
                          <th className="py-4 px-4 font-bold text-slate-900">Date</th>
                          <th className="py-4 px-4 font-bold text-slate-900">Status</th>
                          <th className="py-4 px-4 font-bold text-slate-900">Total</th>
                          <th className="py-4 pl-4 font-bold text-right text-slate-900"></th>
                        </tr>
                      </thead>
                      <tbody className="text-sm font-medium text-slate-600">
                        <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="py-5 pr-4 text-slate-800">673f51f0b2700195c44c781e</td>
                          <td className="py-5 px-4">2024-11-21</td>
                          <td className="py-5 px-4 text-slate-900">COMPLETED</td>
                          <td className="py-5 px-4">€1.87 for 1 item</td>
                          <td className="py-5 pl-4 text-right">
                            <button className="px-6 py-2.5 text-sm font-bold text-white transition-all bg-[#a65d53] rounded-xl hover:bg-[#8c4e45] shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5 whitespace-nowrap">
                              Invoice
                            </button>
                          </td>
                        </tr>
                        <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="py-5 pr-4 text-slate-800">673f51f5b2700195c44c7834</td>
                          <td className="py-5 px-4">2024-11-21</td>
                          <td className="py-5 px-4 text-slate-900">PENDING</td>
                          <td className="py-5 px-4">€59.98 for 1 item</td>
                          <td className="py-5 pl-4 text-right">
                            <button className="px-6 py-2.5 text-sm font-bold text-white transition-all bg-[#a65d53] rounded-xl hover:bg-[#8c4e45] shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5 whitespace-nowrap">
                              Invoice
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* --- MY SUBSCRIPTIONS TAB --- */}
              {activeTab === 'subscriptions' && (
                <div className="space-y-10 animate-in fade-in duration-300">
                  
                  {/* General Info Table */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden text-sm md:text-base">
                    <div className="flex border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">Status</div>
                      <div className="w-2/3 p-4 font-medium text-slate-700">ACTIVE</div>
                    </div>
                    <div className="flex border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">Start Date</div>
                      <div className="w-2/3 p-4 font-medium text-slate-700">2024-11-21</div>
                    </div>
                    <div className="flex border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">Next Payment date</div>
                      <div className="w-2/3 p-4 font-medium text-slate-700">2024-11-24</div>
                    </div>
                    <div className="flex border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">Payment</div>
                      <div className="w-2/3 p-4 font-medium text-slate-700"></div>
                    </div>
                    <div className="flex hover:bg-slate-50 transition-colors items-center">
                      <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">Actions</div>
                      <div className="w-2/3 p-4">
                        <button className="px-6 py-2.5 text-sm font-bold text-white transition-all bg-[#a65d53] rounded-xl hover:bg-[#8c4e45] shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Subscription Totals */}
                  <div>
                    <h3 className="mb-4 text-2xl font-extrabold text-slate-900">Subscription totals</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b-2 border-slate-200 bg-slate-50">
                            <th className="py-3 px-4 font-bold text-slate-900">Product</th>
                            <th className="py-3 px-4 font-bold text-right text-slate-900">Total</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm font-medium md:text-base text-slate-700">
                          <tr className="border-b border-slate-100 hover:bg-slate-50">
                            <td className="py-4 px-4">Monthly PREMIUM Subscription - Rebills every month</td>
                            <td className="py-4 px-4 text-right">€59.98</td>
                          </tr>
                          <tr className="border-b border-slate-100 hover:bg-slate-50">
                            <td className="py-4 px-4 font-bold text-slate-900">SubTotal:</td>
                            <td className="py-4 px-4 text-right font-bold text-slate-900">€59.98</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="py-4 px-4 font-bold text-slate-900">Total:</td>
                            <td className="py-4 px-4 text-right font-bold text-slate-900">€59.98</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Billing Address */}
                  <div>
                    <h3 className="mb-4 text-2xl font-extrabold text-slate-900">Billing address</h3>
                    <div className="border border-slate-200 rounded-xl overflow-hidden text-sm md:text-base">
                      <div className="flex border-b border-slate-200 hover:bg-slate-50 transition-colors">
                        <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">Address</div>
                        <div className="w-2/3 p-4 font-medium text-slate-700">test</div>
                      </div>
                      <div className="flex border-b border-slate-200 hover:bg-slate-50 transition-colors">
                        <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">Country</div>
                        <div className="w-2/3 p-4 font-medium text-slate-700">test</div>
                      </div>
                      <div className="flex border-b border-slate-200 hover:bg-slate-50 transition-colors">
                        <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">City</div>
                        <div className="w-2/3 p-4 font-medium text-slate-700">test</div>
                      </div>
                      <div className="flex border-b border-slate-200 hover:bg-slate-50 transition-colors">
                        <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">State</div>
                        <div className="w-2/3 p-4 font-medium text-slate-700">test</div>
                      </div>
                      <div className="flex hover:bg-slate-50 transition-colors">
                        <div className="w-1/3 p-4 font-bold text-slate-900 bg-slate-50/50">Email</div>
                        <div className="w-2/3 p-4 font-medium text-slate-700">john@wpacademy.net</div>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* --- ACCOUNT DETAILS TAB --- */}
              {activeTab === 'account' && (
                <div className="animate-in fade-in duration-300">
                  <form className="space-y-6">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-2 text-sm font-bold text-slate-700">First Name</label>
                        <input 
                          type="text" 
                          defaultValue="John"
                          className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="block mb-2 text-sm font-bold text-slate-700">Last Name</label>
                        <input 
                          type="text" 
                          defaultValue="Sample"
                          className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block mb-2 text-sm font-bold text-slate-700">Display Name</label>
                      <input 
                        type="text" 
                        defaultValue="John"
                        className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block mb-2 text-sm font-bold text-slate-700">Email / Username*</label>
                      <input 
                        type="email" 
                        defaultValue="john@wpacademy.net"
                        className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all"
                        required
                      />
                    </div>

                    <div className="pt-4 mt-6 border-t border-slate-100">
                      <h4 className="mb-4 text-lg font-extrabold text-slate-900">Password Change</h4>
                      
                      <div className="space-y-5">
                        <div>
                          <label className="block mb-2 text-sm font-bold text-slate-700">Current password (leave blank to leave unchanged)</label>
                          <input 
                            type="password" 
                            className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all"
                          />
                        </div>
                        <div>
                          <label className="block mb-2 text-sm font-bold text-slate-700">New password (leave blank to leave unchanged)</label>
                          <input 
                            type="password" 
                            className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all"
                          />
                        </div>
                        <div>
                          <label className="block mb-2 text-sm font-bold text-slate-700">Confirm new password</label>
                          <input 
                            type="password" 
                            className="w-full px-5 py-3.5 text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#a65d53] focus:ring-1 focus:ring-[#a65d53] focus:bg-white transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-6">
                      <button 
                        type="button" 
                        className="px-8 py-4 text-sm font-bold text-white transition-all bg-[#a65d53] rounded-xl hover:bg-[#8c4e45] shadow-[0_4px_14px_0_rgba(166,93,83,0.39)] hover:shadow-[0_6px_20px_rgba(166,93,83,0.23)] hover:-translate-y-0.5"
                      >
                        Save Changes
                      </button>
                    </div>
                    
                  </form>
                </div>
              )}

            </div>
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
};

export default MyAccount;