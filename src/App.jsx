import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Navbar } from "./myComponents/Navbar";
import { Hero } from "./myComponents/Hero";
import { Features } from "./myComponents/Features";
import { ResumeSection } from "./myComponents/ResumeSection";
import { Footer } from "./myComponents/Footer";
import LoginForm from "./myComponents/LoginForm";
import SignupForm from "./myComponents/SignupForm";
import ContactUs from "./myComponents/ContactUs";
import AboutUs from "./myComponents/AboutUs";
import TermsAndConditions from "./myComponents/TermsAndConditions";
import PrivacyPolicy from "./myComponents/PrivacyPolicy";
import ResumeAnalyzer from "./myComponents/ResumeAnalyzer";

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <div className="mx-auto max-w-6xl px-4">
        <ResumeSection />
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/signup" element={<SignupForm />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/terms" element={<TermsAndConditions />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
