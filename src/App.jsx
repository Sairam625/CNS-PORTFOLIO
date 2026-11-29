import React, { Component, useEffect } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import ProjectOverview from "./pages/ProjectOverview";
import Architecture from "./pages/Architecture";
import Security from "./pages/Security";
import Workflow from "./pages/Workflow";
import Attacks from "./pages/Attacks";
import Implementation from "./pages/Implementation";
import Testing from "./pages/Testing";
import Simulator from "./pages/Simulator";
import Team from "./pages/Team";
import Gallery from "./pages/Gallery";

// Fail-safe Error Boundary to prevent blank screens
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-white flex items-center justify-center p-6 text-center font-mono">
          <div className="max-w-md p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl">
            <h2 className="text-emerald-400 font-bold text-lg">Section Loading Notice</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {String(this.state.error?.message || "An issue occurred while loading this section.")}
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.hash = "#/";
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Fail-safe ScrollToTop using standard window.scrollTo(0, 0)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        window.scrollTo(0, 0);
      }
    } catch (e) {
      // Ignored
    }
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 transition-colors duration-200">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/project" element={<ProjectOverview />} />
                <Route path="/architecture" element={<Architecture />} />
                <Route path="/security" element={<Security />} />
                <Route path="/workflow" element={<Workflow />} />
                <Route path="/attacks" element={<Attacks />} />
                <Route path="/implementation" element={<Implementation />} />
                <Route path="/testing" element={<Testing />} />
                <Route path="/simulator" element={<Simulator />} />
                <Route path="/team" element={<Team />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
