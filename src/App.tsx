import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PricingPage from './pages/Pricing';
import LibraryPage from './pages/Library';
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import TermsAndConditionsPage from './pages/TermsAndConditions';
import PrivacyPolicyPage from './pages/PrivacyPolicy';
import ResetPasswordPage from './pages/ResetPassword';
import MyAccountPage from './pages/MyAccount';
import GoogleTranslateWidget from './components/GoogleTranslateWidget';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signin" element={<LoginPage />} />
          <Route path="/sign-in" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/register" element={<SignupPage />} />
          <Route path="/sign-up" element={<SignupPage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/my-account" element={<MyAccountPage />} />
          {/* Fallback to Home if route doesn't exist */}
          <Route path="*" element={<Home />} />
        </Routes>
        <GoogleTranslateWidget />
      </div>
    </Router>
  );
}

export default App;
