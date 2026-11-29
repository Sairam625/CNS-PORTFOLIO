import React from "react";
import { teamMembers, projectGuide, projectMeta } from "../data/projectData";
import GithubIcon from "../components/GithubIcon";
import {
  User,
  Camera,
  GraduationCap,
  Building,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Team() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
          <span>Academic Contributors & Supervision</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          The Engineering Team Behind UPI Offline Mesh
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Designed and engineered as a capstone Cryptography and Network Security (CNS) course project at the Department of Computer Science & Engineering, KLE Technological University, Hubballi (2026–2027).
        </p>
      </div>

      {/* Team Members Grid - Styled precisely to match reference cards */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Team Members
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            Project Development Team
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200 dark:border-[#1a2642] bg-white dark:bg-[#070e1e] p-4 sm:p-5 flex flex-col justify-between shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-cyan-500/10"
            >
              <div>
                {/* Photo or Placeholder Image */}
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 border border-slate-200/80 dark:border-slate-800/80 flex items-center justify-center group mb-4">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-4 text-center space-y-3">
                      {/* Stylized Avatar Silhouette */}
                      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-500/20 via-emerald-500/20 to-indigo-500/20 border border-cyan-500/30 flex items-center justify-center text-slate-400 shadow-inner group-hover:scale-105 transition-transform">
                        <User className="w-10 h-10 text-cyan-600 dark:text-cyan-400 stroke-[1.5]" />
                      </div>
                      
                      <div className="space-y-1">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25">
                          {member.initials}
                        </span>
                        <div className="flex items-center justify-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-500 pt-1">
                          <Camera className="w-3 h-3 opacity-60" />
                          <span>Photo Placeholder</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white tracking-tight">
                    {member.name}
                  </h3>
                </div>

                {/* Divider Line */}
                <div className="border-t border-slate-200 dark:border-slate-800/90 my-3.5" />

                {/* Roll No Pill Box */}
                <div className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400 text-[10px] font-mono font-bold tracking-wider uppercase">
                    ROLL NO.
                  </span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-bold font-mono text-base">
                    {member.rollNo}
                  </span>
                </div>
              </div>

              {/* Bottom Institution & Department Meta */}
              <div className="pt-4 mt-2 space-y-0.5 border-t border-slate-100 dark:border-slate-800/50">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                  {member.department}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {member.institution}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Faculty Mentorship & Institutional Credentials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Faculty Guide Card */}
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-4 glass-card shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 block">
                Project Supervision & Mentorship
              </span>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {projectGuide.name}
              </h3>
            </div>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-2 leading-relaxed">
            <p className="font-medium text-slate-800 dark:text-slate-200">
              {projectGuide.designation}, {projectGuide.institution}
            </p>
            <p className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
              Specialization: {projectGuide.specialization}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 italic">
            “Special thanks to our course faculty for guidance in cryptographic threat modeling and multi-threaded race condition verification.”
          </div>
        </div>

        {/* Course & Department Metadata */}
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-4 glass-card shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 block">
                Academic Course Information
              </span>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {projectMeta.courseName} ({projectMeta.courseCode})
              </h3>
            </div>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 font-mono">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Institution:</span> {projectMeta.institution}
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Department:</span> {projectMeta.department}
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Academic Year:</span> {projectMeta.academicYear}
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Core Domain:</span> Financial Cryptography & Network Simulation
            </div>
          </div>

          <div className="pt-2">
            <a
              href={projectMeta.github.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-all shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Explore GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link to="/simulator" className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
          ← Back to Live Simulator
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <span>Return to Homepage</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
