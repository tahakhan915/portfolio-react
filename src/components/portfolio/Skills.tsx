import React from 'react';

type Skill = {
  name: string;
  level: number;
  description: string;
  color: string;
  bgColor: string;
  icon: React.ReactNode;
};

const Skills: React.FC = () => {
  const skills: Skill[] = [
    {
      name: 'React JS',
      level: 92,
      description:
        'Building dynamic, component-based UIs with hooks, context, and modern patterns.',
      color: 'text-cyan-400',
      bgColor: 'from-cyan-500/20 to-blue-500/20',
      icon: (
        <svg viewBox="0 0 128 128" className="w-14 h-14">
          <g fill="#61DAFB">
            <circle cx="64" cy="64" r="11.4" />
            <path
              d="M107.3 45.2c-2.2-.8-4.5-1.6-6.9-2.3.6-2.4 1.1-4.8 1.5-7.1 2.1-13.2-.2-22.5-6.6-26.1-1.9-1.1-4-1.6-6.4-1.6-7 0-15.9 5.2-24.9 13.9-9-8.7-17.9-13.9-24.9-13.9-2.4 0-4.5.5-6.4 1.6-6.4 3.7-8.7 13-6.6 26.1.4 2.3.9 4.7 1.5 7.1-2.4.7-4.7 1.4-6.9 2.3C8.2 50 1.4 56.6 1.4 64s6.9 14 19.3 18.8c2.2.8 4.5 1.6 6.9 2.3-.6 2.4-1.1 4.8-1.5 7.1-2 13.2.3 22.5 6.7 26.1 1.9 1.1 4 1.6 6.4 1.6 7.1 0 16-5.2 24.9-13.9 9 8.7 17.9 13.9 24.9 13.9 2.4 0 4.5-.5 6.4-1.6 6.4-3.7 8.7-13 6.6-26.1-.4-2.3-.9-4.7-1.5-7.1 2.4-.7 4.7-1.4 6.9-2.3 12.5-4.8 19.3-11.4 19.3-18.8s-6.8-14-19.3-18.8zm-3.5 33.9c-2 .7-4.1 1.3-6.3 1.9-1.5-4.7-3.4-9.7-5.7-14.8 2.3-5 4.1-9.9 5.6-14.6 19.5 5.6 23 14.4 6.4 27.5zm-7.3 14.4c.9 9.4.5 15.9-1.5 19.7-1.8 3.5-5.6 3.8-10.7 2.2-4.6-1.5-9.7-4-14.8-7.3 3.6-3.9 7.2-8.3 10.6-13.2 6-.5 11.6-1.3 16.5-2.3zM41.2 108c-2.3.8-4.2 1.2-5.7 1.2-3.1 0-5.3-1-6.8-3-3.3-4.1-4.4-14.1-1.2-26.3 3.2.9 6.8 1.6 10.6 2.1 3.4 4.9 7 9.3 10.6 13.2-5 3.3-10 5.7-14.5 7.2l6.9-6.1zm-8.5-90c1.5-2 3.6-3 6.8-3 1.6 0 3.5.4 5.7 1.2 4.6 1.5 9.5 4 14.5 7.3-3.6 3.9-7.2 8.3-10.6 13.2-3.8.5-7.4 1.2-10.6 2.1-.6-2.2-1-4.4-1.4-6.5-1.1-6.3-.9-11.5.6-14.3zm-3.5 62.6c-2.2-.6-4.3-1.2-6.3-1.9-16.6-13.1-13.1-21.8 6.5-27.5 1.4 4.7 3.3 9.6 5.6 14.6-2.4 5.1-4.3 10-5.8 14.8z"
            />
          </g>
        </svg>
      ),
    },
    {
      name: 'Node.js',
      level: 88,
      description:
        'Building fast, scalable server-side applications and RESTful APIs with JavaScript.',
      color: 'text-green-400',
      bgColor: 'from-green-500/20 to-emerald-500/20',
      icon: (
        <svg viewBox="0 0 128 128" className="w-14 h-14">
          <path
            fill="#83CD29"
            d="M112.771 30.334L68.674 4.729c-2.781-1.584-6.402-1.584-9.205 0L14.901 30.334C12.031 31.985 10 35.088 10 38.407v51.142c0 3.319 2.084 6.423 4.954 8.083L26.609 104.1c5.646 2.783 7.671 2.783 10.235 2.783 8.342 0 13.14-5.069 13.14-13.851V42.834c0-.714-.262-1.345-.972-1.345h-5.59c-.723 0-2.216.631-2.216 1.342v50.2c0 3.892-3.744 7.771-10.227 4.526L18.826 90.85c-.41-.213-.704-.693-.704-1.173V38.407c0-.478.556-.98.967-1.21l44.07-25.554c.4-.228 1.015-.228 1.412 0l43.116 25.55c.4.239.53.738.53 1.214v51.135c0 .479-.066.98-.473 1.229l-43.406 25.182c-.367.225-.86.225-1.265 0l-11.364-6.783c-.343-.192-.744-.261-1.071-.075-3.176 1.8-3.756 2.035-6.725 3.065-.731.252-1.807.692 .393 1.926l14.797 8.754a9.294 9.294 0 004.614 1.286c1.651 0 3.275-.443 4.692-1.286l43.945-25.589c2.87-1.672 4.524-4.764 4.524-8.083V38.407c0-3.319-1.654-6.414-4.523-8.073z"
          />
        </svg>
      ),
    },
    {
      name: 'MongoDB',
      level: 85,
      description:
        'Designing flexible, scalable NoSQL databases with efficient queries and aggregations.',
      color: 'text-emerald-400',
      bgColor: 'from-emerald-500/20 to-green-500/20',
      icon: (
        <svg viewBox="0 0 128 128" className="w-14 h-14">
          <path
            fill="#4FAA41"
            d="M90.491 57.282c-.37-4.79-1.347-9.48-3.044-13.96-3.5-10.234-9.81-18.587-18.2-25.43-2.21-1.812-4.52-3.5-6.98-4.964-.555-.37-.832-.74-1.11-1.295C60.233 9.75 59.494 7.888 58.755 6c-.37.925-.647 1.48-.832 2.036-.74 1.85-1.48 3.54-2.22 5.31-.37.74-.555 1.02-1.11 1.48-2.75 1.813-5.47 3.545-8.2 5.358-8.4 6.844-14.72 15.195-18.2 25.43-1.7 4.48-2.677 9.17-3.05 13.96-.09 1.213-.18 2.426-.18 3.64 0 12.41 5.67 24.82 15.17 32.41.26.184.482.462.646.74a30.06 30.06 0 001.664 4.78c.74 1.85 1.48 3.54 2.22 5.31l2.22 5.31v.092c.648.74 1.387 1.48 2.035 2.22.648-.74 1.387-1.48 2.035-2.22v-.092l2.22-5.31c.74-1.77 1.48-3.46 2.22-5.31a30.06 30.06 0 001.664-4.78c.164-.278.386-.556.646-.74 9.5-7.59 15.17-20 15.17-32.41 0-1.214-.09-2.427-.18-3.64zm-26.97 31.18c-.37-4.79-.37-9.48-.74-14.17 0-.37 0-.74-.092-1.202 0-4.79-.092-9.57-.092-14.36 0-4.42.092-8.94.092-13.36 0-3.15.092-6.3.184-9.45 0-1.67.09-3.33.183-5 .093-1.48.37-2.88.648-4.35.277-1.42.647-2.78 1.017-4.16.092-.28.092-.56.184-.93l.092-.37c.185.093.37.185.463.277.277.277.555.462.832.647 5.82 4.45 10.53 9.73 14.08 15.93 2.95 5.17 4.8 10.8 5.5 16.66.185 1.85.37 3.7.37 5.55 0 1.85-.092 3.7-.185 5.55-.37 3.24-1.017 6.47-1.85 9.62-.83 3.15-1.94 6.2-3.33 9.16-1.48 3.24-3.33 6.2-5.4 9.07-.74 1.02-1.48 2.03-2.31 3.05-.186.18-.37.37-.556.556-.277-3.33-.555-6.57-.832-9.81z"
          />
        </svg>
      ),
    },
    {
      name: 'Express.js',
      level: 87,
      description:
        'Creating robust backend APIs with middleware, routing, and authentication systems.',
      color: 'text-slate-200',
      bgColor: 'from-slate-500/20 to-gray-500/20',
      icon: (
        <svg viewBox="0 0 128 128" className="w-14 h-14">
          <path
            fill="#E8E8E8"
            d="M126.67 98.44c-4.56 1.16-7.38.05-9.91-3.75-5.68-8.51-11.95-16.63-18-24.9-.78-1.07-1.59-2.12-2.56-3.41C89 76.42 81.77 85.83 75.26 95.71c-2.4 3.64-4.92 5.2-9.35 3.89L95.81 59.47 67.97 23.2c4.31-.84 7.29-.41 9.93 3.44 5.83 8.53 12.26 16.65 18.67 25.21 6.45-8.51 12.9-16.62 18.94-25.04 2.41-3.83 5.94-4.38 9.97-2.35-5.53 8.13-7.18 10.18-17.28 23.53 5.53 7.28 11.21 14.66 16.89 22.06 2.07 2.7 4.22 5.34 6.26 8.06 1.43 1.89 1.76 3.85-.68 4.56zM1.19 61.51c.49-2.33.83-4.7 1.51-6.96 6.54-23.35 33.27-33.09 51.7-18.68 10.78 8.45 13.46 20.42 12.93 33.95H8.26c-.75 20.22 13.82 32.41 32.37 26.19 6.51-2.18 10.34-7.28 12.26-13.59 1-3.16 2.59-3.65 5.57-2.74-1.53 7.93-4.96 14.55-12.22 18.59-10.85 6.03-26.35 4.02-34.56-4.48-4.76-4.93-6.73-11.17-7.61-17.8-.15-1.1-.34-2.2-.52-3.28-.02-3.72-.02-7.43-.02-11.22l-.04-.02.01-.01.04-.01zm7.13-2.43h52.48c-.34-16.72-10.81-28.6-24.97-28.71-15.54-.14-26.7 11.48-27.51 28.71z"
          />
        </svg>
      ),
    },
  ];

  const otherSkills = [
    'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS',
    'Redux', 'Next.js', 'REST APIs', 'GraphQL', 'JWT Auth', 'Git & GitHub', 'Postman',
  ];

  return (
    <section id="skills" className="py-24 px-6 relative bg-slate-950/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-mono text-sm mb-3">{'// 02. my skills'}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Tech <span className="text-emerald-400">Stack</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Core technologies I use to build modern, scalable, and performant web applications.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full mt-6" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group relative bg-slate-900/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${skill.bgColor} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
              <div className="relative">
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <h3 className={`text-xl font-bold text-center mb-2 ${skill.color}`}>
                  {skill.name}
                </h3>
                <p className="text-slate-400 text-sm text-center mb-4 leading-relaxed">
                  {skill.description}
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-500">Proficiency</span>
                    <span className={skill.color}>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-900/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <h3 className="text-xl font-semibold text-white mb-5 text-center">
            Other Technologies & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {otherSkills.map((s) => (
              <span
                key={s}
                className="px-4 py-2 bg-slate-800/80 border border-white/10 rounded-lg text-slate-300 text-sm font-mono hover:border-blue-500/50 hover:text-blue-400 hover:-translate-y-0.5 transition-all cursor-default"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
