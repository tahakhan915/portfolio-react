import React from 'react';
import { Code, Layers, Rocket, Users } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Code, value: '2+', label: 'Years Experience' },
    { icon: Layers, value: '20+', label: 'Projects Built' },
    { icon: Rocket, value: '15+', label: 'Technologies' },
    { icon: Users, value: '10+', label: 'Happy Clients' },
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-mono text-sm mb-3">{'// 01. about me'}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Who Am <span className="text-emerald-400">I?</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl blur-2xl opacity-20" />
            <div className="relative bg-slate-900/80 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-slate-400 text-sm font-mono ml-2">about.js</span>
              </div>
              <pre className="font-mono text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
{`const developer = {
  name: `}<span className="text-emerald-400">'Muhammad Taha'</span>{`,
  role: `}<span className="text-emerald-400">'MERN Stack Developer'</span>{`,
  location: `}<span className="text-emerald-400">'Pakistan'</span>{`,
  stack: [`}
                <span className="text-blue-400">'React'</span>{`, `}
                <span className="text-blue-400">'Node.js'</span>{`,
          `}<span className="text-blue-400">'MongoDB'</span>{`, `}
                <span className="text-blue-400">'Express'</span>{`],
  passion: `}<span className="text-emerald-400">'Building great products'</span>{`,
  learning: `}<span className="text-emerald-400">'Always'</span>{`,
};`}
              </pre>
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-slate-300 text-lg leading-relaxed">
              Hi! I'm <span className="text-blue-400 font-semibold">Taha</span>, a passionate
              Full-Stack Developer specializing in the MERN stack. I love turning complex
              problems into simple, beautiful, and intuitive solutions.
            </p>
            <p className="text-slate-400 leading-relaxed">
              My journey into web development began with curiosity and has grown into a deep
              passion for crafting end-to-end web experiences. From designing sleek UIs in
              React to architecting robust backends with Node.js and Express, I enjoy every
              part of the process.
            </p>
            <p className="text-slate-400 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to
              open source, or mentoring fellow developers. I believe in continuous learning
              and the power of collaboration.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="bg-slate-900/50 border border-white/10 rounded-xl p-4 hover:border-blue-500/50 hover:bg-slate-900 transition-all group"
                  >
                    <Icon className="w-6 h-6 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
