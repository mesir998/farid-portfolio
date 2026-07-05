const About = () => {
  return (
    <section id="about" className="py-24 bg-[#0B1121]">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl text-white">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#00C68D]">
              Me
            </span>
          </h2>
          <div className="w-16 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-blue-500 to-[#00C68D]"></div>
        </div>

        {/* Content Grid */}
        <div className="grid items-start grid-cols-1 gap-12 lg:grid-cols-12">
         
          <div className="space-y-6 text-lg text-[#94A3B8] lg:col-span-7 select-none cursor-default">
            <p>
              I am an Informatics Engineering graduate with a strong interest in
              Frontend Development. I enjoy the process of transforming ideas
              and designs into interactive, responsive, and user-friendly
              websites.
            </p>
            <p>
              I enjoy the challenge of creating websites that not only function
              smoothly but are also{" "}
              <span className="font-semibold text-[#00C68D]">
                fast, responsive, and user-friendly
              </span>
              . My current focus is within the{" "}
              <span className="font-semibold text-white">
                React and Vue ecosystem
              </span>
              , where I continuously explore best practices for building modern
              web applications.
            </p>
            <p>
              Beyond the screen, I am an enthusiastic learner. I believe
              technology evolves rapidly, and the ability to adapt is one of the
              most valuable qualities a developer can have.
            </p>
          </div>

          {/* Right Column: Cards Highlight */}
          <div className="space-y-4 lg:col-span-5">
           
            <div className="p-6 transition-all duration-300 border rounded-xl bg-gray-900/40 border-gray-800/60 hover:border-[#00C68D]/40 hover:bg-gray-800/40 hover:shadow-lg hover:shadow-[#00C68D]/5">
              
              <h3 className="flex items-center gap-3 text-lg font-bold text-white select-none cursor-default">
                <span>🎓</span> Education
              </h3>
              <div className="mt-3 select-none cursor-default">
                <p className="text-[#94A3B8]">
                  Bachelor of Informatics Engineering
                </p>
                <p className="font-medium text-[#00C68D]">
                  Esa Unggul University
                </p>
                <p className="mt-1 text-xs font-bold tracking-wider text-gray-500 uppercase">
                  Graduated 2025
                </p>
              </div>
            </div>

            {/* Card 2: Current Focus */}
            <div className="p-6 transition-all duration-300 border rounded-xl bg-gray-900/40 border-gray-800/60 hover:border-blue-500/40 hover:bg-gray-800/40 hover:shadow-lg hover:shadow-blue-500/5">
              {/* Tambahin select-none cursor-default di sini */}
              <h3 className="flex items-center gap-3 text-lg font-bold text-white select-none cursor-default">
                <span>🚀</span> Current Focus
              </h3>
              <div className="mt-3 select-none cursor-default">
                <p className="text-[#94A3B8]">Frontend Engineering</p>
                <p className="font-medium text-blue-400">React.js & Vue.js</p>
                <p className="mt-1 text-xs font-bold tracking-wider text-gray-500 uppercase">
                  Responsive & Interactive UI
                </p>
              </div>
            </div>

            {/* Card 3: Based in */}
            <div className="p-6 transition-all duration-300 border rounded-xl bg-gray-900/40 border-[#00C68D]/30 hover:border-[#00C68D] hover:bg-gray-800/40 hover:shadow-lg hover:shadow-[#00C68D]/10">
              {/* Tambahin select-none cursor-default di sini */}
              <h3 className="flex items-center gap-3 text-lg font-bold text-white select-none cursor-default">
                <span>📍</span> Based in
              </h3>
              <div className="mt-3 select-none cursor-default">
                <p className="text-[#94A3B8]">Tangerang, Indonesia</p>
                <p className="font-medium text-[#00C68D]">
                  Open for Remote / On-site
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
