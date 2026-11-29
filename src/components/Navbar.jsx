import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { projectMeta } from "../data/projectData";
import GithubIcon from "./GithubIcon";
import {
  Shield,
  Radio,
  Lock,
  Cpu,
  GitBranch,
  Bug,
  Code2,
  CheckCircle2,
  PlayCircle,
  Users,
  Image,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown
} from "lucide-react";

export default function Navbar() {
  const { theme, isDark, toggleTheme, soundEnabled, toggleSound } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click or navigation
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMoreDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMoreDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      try {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        const currentScroll = window.scrollY || 0;
        setScrollProgress(totalScroll > 0 ? Math.min(100, Math.max(0, (currentScroll / totalScroll) * 100)) : 0);
      } catch (e) {}
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Primary streamlined navigation items
  const primaryNavItems = [
    { name: "Home", path: "/" },
    { name: "Overview", path: "/project", icon: Radio },
    { name: "Architecture", path: "/architecture", icon: GitBranch },
    { name: "Security", path: "/security", icon: Lock },
    { name: "Threats", path: "/attacks", icon: Bug },
    { name: "Gallery", path: "/gallery", icon: Image },
  ];

  // Secondary items tucked neatly inside "More" dropdown
  const moreNavItems = [
    { name: "Transaction Workflow", path: "/workflow", icon: Cpu, desc: "7-stage payment lifecycle" },
    { name: "Implementation & APIs", path: "/implementation", icon: Code2, desc: "Spring Boot code & REST reference" },
    { name: "Testing & Concurrency", path: "/testing", icon: CheckCircle2, desc: "Multi-threaded race condition audits" },
    { name: "Project Team", path: "/team", icon: Users, desc: "Authors & faculty mentorship" }
  ];

  const isMoreActive = moreNavItems.some(item => item.path === location.pathname);

  return (
    <>
      {/* Top scroll progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-400 z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/90 dark:bg-[#030712]/90 border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200 shadow-sm dark:shadow-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Clean, Non-Wrapping Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 ring-1 ring-white/20 group-hover:scale-105 transition-transform duration-200 shrink-0">
                <span className="font-display font-bold text-white text-base tracking-tight">₹</span>
              </div>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                  UPI Offline Mesh
                </span>
                <span className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                  CNS 26-27
                </span>
              </div>
            </Link>

            {/* Desktop Streamlined Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {primaryNavItems.map(item => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 flex items-center gap-1.5 whitespace-nowrap ${
                      isActive
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-semibold"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

              {/* More Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                    isMoreActive
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-semibold"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <span>More</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${moreDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {moreDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 glass-card">
                    {moreNavItems.map(item => {
                      const Icon = item.icon;
                      const isActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-all ${
                            isActive
                              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-semibold"
                              : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                          }`}
                        >
                          <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold">{item.name}</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Distinct "Live Simulator" CTA button */}
              <Link
                to="/simulator"
                className={`ml-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all duration-150 shadow-sm whitespace-nowrap ${
                  location.pathname === "/simulator"
                    ? "bg-emerald-500 text-slate-950 font-bold shadow-emerald-500/20"
                    : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/35 hover:bg-emerald-500/25"
                }`}
              >
                <PlayCircle className="w-3.5 h-3.5 fill-current" />
                <span>Live Lab</span>
              </Link>
            </nav>

            {/* Right Quick Controls */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Sound Toggle */}
              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? "Mute FinTech sounds" : "Enable FinTech sounds"}
                className={`p-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                  soundEnabled
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
                aria-label="Toggle Sound"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700/80 transition-colors cursor-pointer"
                aria-label="Toggle Theme"
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-600" />}
              </button>

              {/* GitHub Link */}
              <a
                href={projectMeta.github.url}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Code</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070d1d] px-4 pt-3 pb-6 space-y-1 shadow-2xl animate-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2 mb-3">
              {[...primaryNavItems, ...moreNavItems, { name: "Live Simulator", path: "/simulator", icon: PlayCircle }].map(item => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon || Radio;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium ${
                      isActive
                        ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 font-bold"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
              <span>{projectMeta.courseCode} · {projectMeta.academicYear}</span>
              <a
                href={projectMeta.github.url}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-500 hover:underline flex items-center gap-1 font-mono font-semibold"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
