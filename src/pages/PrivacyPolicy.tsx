import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyPolicy = () => {
  return (
    <>
      <Header />
      
      {/* pt-20 offsets the fixed Header */}
      <div className="flex flex-col min-h-screen pt-20 font-sans text-slate-900 bg-[#fffdfa] selection:bg-[#a65d53] selection:text-white">
        
        <main className="flex-1 w-full max-w-5xl px-6 py-16 mx-auto md:py-24">
          
          {/* Content Card */}
          <div className="p-8 bg-white border shadow-2xl sm:p-12 md:p-16 border-slate-200 shadow-slate-200/40 rounded-[2.5rem]">
            
            {/* Page Header */}
            <div className="mb-12">
              <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                Privacy Policy
              </h1>
              <div className="w-16 h-1.5 bg-[#a65d53] rounded-full mb-8"></div>
              <p className="text-sm font-bold tracking-widest uppercase text-slate-400">
                Last Updated: March 2026
              </p>
            </div>

            <hr className="mb-12 border-slate-200" />

            {/* Policy Content */}
            <div className="grid grid-cols-1 gap-12 leading-relaxed text-slate-600">
              
              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">1. Consent to Privacy Policy</h2>
                <p>
                  By your continued use of the merchant’s services following the posting of this Privacy Policy, you agree to this Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">2. Information Collection and Personally Identifiable Information</h2>
                <p className="mb-4">We collect the following personal data:</p>
                <ul className="pl-6 mb-6 space-y-2 list-disc">
                  <li><strong className="text-slate-900">Registration data:</strong> email address, password, first name, last name, phone number, and payment details.</li>
                  <li><strong className="text-slate-900">Usage data:</strong> information about your activity when using our services.</li>
                  <li><strong className="text-slate-900">Marketing data:</strong> email address for communication of offers, newsletters, or updates.</li>
                </ul>
                <p className="mb-6">
                  We use this information to create and manage your account, contact you, enable payments, prevent fraud, customize services, and improve your experience.
                </p>
                
                <div className="p-6 mb-6 border bg-slate-50 rounded-2xl border-slate-100">
                  <h3 className="mb-3 font-bold text-slate-900">Legal basis:</h3>
                  <ul className="pl-6 space-y-2 list-disc text-slate-700">
                    <li>Contract performance (to provide services).</li>
                    <li>Legitimate interests (direct marketing and service improvement).</li>
                    <li>Compliance with legal obligations (e.g., accounting, tax).</li>
                  </ul>
                </div>

                <h3 className="mb-3 font-bold text-slate-900">Your rights:</h3>
                <p className="mb-4">
                  You may request correction, deletion, access, data portability, restriction of processing, or object to processing (especially marketing). We will honor such requests unless an overriding legal obligation applies.
                </p>
                <p>
                  We entrust processing to GDPR-compliant data processors, such as hosting providers and payment processors. We may also be legally required to disclose information to authorities (e.g., police or courts).
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">3. Information Use</h2>
                <ul className="pl-6 space-y-2 list-disc">
                  <li>Processing payments securely.</li>
                  <li>Customizing services, ads, and recommendations.</li>
                  <li>Contacting you and responding to requests.</li>
                  <li>Conducting research and improving services.</li>
                  <li>Preventing fraud and ensuring security.</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">4. Information Sharing and Disclosure</h2>
                <p className="mb-4">We will not disclose your personally identifiable information except:</p>
                <ul className="pl-6 mb-4 space-y-2 list-disc">
                  <li>Where required by law.</li>
                  <li>For service provision (e.g., hosting, payment processing).</li>
                  <li>In connection with corporate transactions (e.g., merger or sale).</li>
                  <li>With carefully selected contractors bound by confidentiality.</li>
                </ul>
                <p>
                  We may share aggregate, anonymous information with partners, advertisers, or content distributors.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">5. Changing or Deleting Your Information</h2>
                <p>
                  You may review, update, correct, or delete your personal information by contacting us. Deletion may deactivate your account. We may retain archived data where legally required.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">6. Use of Cookies and Similar Technologies</h2>
                <p className="mb-4">
                  The merchant uses cookies, web beacons, device fingerprinting, and similar technologies for functionality, analytics, personalization, and advertising.
                </p>
                <h3 className="mb-3 font-bold text-slate-900">Types of cookies used include:</h3>
                <ul className="grid grid-cols-1 gap-3 mb-6 md:grid-cols-2">
                  <li className="px-4 py-3 font-medium border bg-slate-50 rounded-xl border-slate-200 text-slate-700">Persistent and session cookies</li>
                  <li className="px-4 py-3 font-medium border bg-slate-50 rounded-xl border-slate-200 text-slate-700">Strictly necessary cookies</li>
                  <li className="px-4 py-3 font-medium border bg-slate-50 rounded-xl border-slate-200 text-slate-700">Performance cookies</li>
                  <li className="px-4 py-3 font-medium border bg-slate-50 rounded-xl border-slate-200 text-slate-700">Functionality cookies</li>
                  <li className="px-4 py-3 font-medium border bg-slate-50 rounded-xl border-slate-200 text-slate-700">Targeting/advertising cookies</li>
                </ul>
                <p className="mb-4">
                  Cookies help improve navigation, remember preferences, and display relevant ads. You can manage cookies in your browser settings. Blocking cookies may affect site functionality.
                </p>
                <p>
                  We also use Google Analytics and may link cookies to advertising platforms such as Facebook.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">7. Behavioral Advertising and Online Privacy</h2>
                <p className="mb-4">
                  We may use cookies and online identifiers for behavioral advertising, in line with industry standards (see <a href="https://youronlinechoices.eu" target="_blank" rel="noreferrer" className="text-[#a65d53] font-bold hover:underline">youronlinechoices.eu</a>).
                </p>
                <p>
                  You can manage cookies via browser settings, but some site functions may not work if cookies are disabled.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">8. Changes and Updates</h2>
                <p>
                  We may periodically update this Privacy Policy and will notify you by posting the modified version on the Website or contacting you by email.
                </p>
              </section>

              {/* Special Contact Callout Card */}
              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900 md:text-2xl">9. Contact</h2>
                <p>
                  Questions, comments, and requests regarding this Privacy Policy are welcomed and should be addressed to the merchant’s support team.
                </p>
               
              </section>

            </div>
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;