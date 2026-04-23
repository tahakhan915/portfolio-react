import React, { useState } from 'react';
import { Github, ExternalLink, Folder } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
  category: string;
};

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      description:
        'Full-featured online store with product catalog, cart, Stripe payments, order tracking, and admin dashboard. Built with the MERN stack.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
      github: 'https://github.com/tahakhan915',
      demo: '#',
      image:
        'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop',
      category: 'Full Stack',
    },
    {
      title: 'Task Management App',
      description:
        'Collaborative kanban-style task manager with drag & drop, real-time updates via Socket.io, team workspaces, and deadline tracking.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      github: 'https://github.com/tahakhan915',
      demo: '#',
      image:
        'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&auto=format&fit=crop',
      category: 'Full Stack',
    },
    {
      title: 'Social Media Dashboard',
      description:
        'Analytics dashboard aggregating data from multiple social platforms. Features JWT auth, charts, post scheduling, and REST API.',
      tech: ['React', 'Express', 'MongoDB', 'JWT'],
      github: 'https://github.com/tahakhan915',
      demo: '#',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop',
      category: 'Dashboard',
    },
    {
      title: 'Real-Time Chat App',
      description:
        'Modern messaging app with one-on-one and group chats, typing indicators, read receipts, media sharing, and online status.',
      tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      github: 'https://github.com/tahakhan915',
      demo: '#',
      image:
        'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&auto=format&fit=crop',
      category: 'Full Stack',
    },
  ];

  const categories = ['All', 'Full Stack', 'Dashboard'];
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-blue-400 font-mono text-sm mb-3">{'// 03. my work'}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Featured <span className="text-emerald-400">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A selection of projects I've built showcasing my MERN stack expertise and
            problem-solving skills.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full mt-6" />
        </div>

        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-blue-500 to-emerald-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-slate-900/60 text-slate-400 border border-white/10 hover:border-blue-500/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.title}
              className="group bg-slate-900/60 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-slate-900/80 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center">
                    <Folder className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-900/80 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-white hover:bg-blue-500 hover:border-blue-500 transition-all"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-900/80 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-white hover:bg-emerald-500 hover:border-emerald-500 transition-all"
                    aria-label="Live demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono text-emerald-400 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono text-slate-300 px-2.5 py-1 bg-slate-800 border border-white/5 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/tahakhan915"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900/60 border border-white/10 rounded-lg text-white hover:border-blue-500/50 hover:bg-slate-900 transition-all"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
