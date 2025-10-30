import "./App.css";
import { GlowingEffectDemo } from "./components/features";
import { BackgroundPaths } from "./components/ui/background-paths";

function Navbar() {
  return (
    <nav className="fixed w-full top-0 z-50 bg-black/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <span className="text-white font-bold text-xl tracking-wider">
          Traffic Prediction System
        </span>
        <div className="space-x-8">
          <a
            href="#about"
            className="text-white hover:text-indigo-400 transition-colors"
          >
            About
          </a>
          <a
            href="#features"
            className="text-white hover:text-indigo-400 transition-colors"
          >
            Features
          </a>
        </div>
      </div>
    </nav>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="w-full min-h-[60vh] flex items-center justify-center bg-black text-white py-24 px-4"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">About This Project</h2>
        <p className="text-lg leading-relaxed opacity-80">
          Traffic Prediction System is an advanced real-time traffic prediction and
          management system powered by machine learning. It analyzes weather,
          time, and environmental factors to forecast congestion levels across
          urban routes. The interactive Streamlit dashboard visualizes
          predictions with dynamic charts, 3D models, and actionable insights.
          Designed for smart cities, it helps optimize signal control, reduce
          delays, and improve overall traffic efficiency.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/10 text-white/70 py-8 text-center text-sm">
      © {new Date().getFullYear()} DMW Mini Project. All rights reserved.
    </footer>
  );
}

function App() {
  return (
    <div className="dark bg-black min-h-screen w-full font-sans">
      <Navbar />
      <section
        id="hero"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <BackgroundPaths title="Traffic Prediction System" />
        {/* Absolutely covered by black, so add some extra overlay if needed */}
      </section>
      <AboutSection />
      <section id="features" className="relative z-10 px-4 py-24 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-white text-3xl font-bold mb-8 text-center">
            Features
          </h2>
          <GlowingEffectDemo />
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;
