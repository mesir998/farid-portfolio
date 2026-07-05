const Experience = () => {
  // Data Experience
  const experiences = [
    {
      title: "Front-End Developer (Independent Study)",
      company: "PT Presentologics",
      date: "Feb 2024 - Jun 2024",
      description:
        "Applied programming logic to improve code efficiency. Deepened JavaScript knowledge to build dynamic user interfaces, and successfully developed the TemanCater website by implementing modern front-end technologies.",
      techStack: [
        "JavaScript (ES6+)",
        "Vue.js / React.js",
        "Bootstrap / Sass",
        "Team Collaboration",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-[#0B1121]">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl text-white">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#00C68D]">
              Experience
            </span>
          </h2>
          <div className="w-16 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-blue-500 to-[#00C68D]"></div>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Garis Tengah Vertikal */}
          <div className="absolute left-0 w-0.5 h-full bg-gray-800 md:left-1/2 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex items-center justify-between w-full flex-col md:flex-row ${index % 2 === 0 ? "" : "md:flex-row-reverse"}`}
              >
                {/* Bulatan di Garis Tengah */}
                <div className="absolute left-[-9px] md:left-1/2 transform md:-translate-x-1/2 w-5 h-5 rounded-full bg-[#0B1121] border-4 border-[#00C68D] shadow-[0_0_10px_#00C68D] z-10 hidden md:block"></div>

                {/* Card Konten */}
                <div
                  className={`w-full md:w-[45%] ml-8 md:ml-0 p-6 rounded-2xl border border-gray-800 bg-gray-900/40 backdrop-blur-sm transition-all duration-300 hover:border-[#00C68D]/50 hover:shadow-2xl hover:shadow-[#00C68D]/5 group`}
                >
                  <span className="text-sm font-bold tracking-widest text-blue-400 uppercase">
                    {exp.date}
                  </span>

                  {/* Judul: Ditambahin select-none dan cursor-default */}
                  <h3 className="mt-2 text-xl font-bold text-white transition-colors group-hover:text-[#00C68D] select-none cursor-default">
                    {exp.title}
                  </h3>

                  <p className="mt-1 font-medium text-gray-300 select-none cursor-default">
                    {exp.company}
                  </p>

                  <p className="mt-4 leading-relaxed text-[#94A3B8] select-none cursor-default">
                    {exp.description}
                  </p>

                  {/* Bagian ini yang nampilin Tech Stack Badges */}
                  {exp.techStack && exp.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-6">
                      {exp.techStack.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          // Badge: Ditambahin select-none dan cursor-default di ujungnya
                          className="px-3 py-1 text-sm font-medium transition-colors border rounded-full text-[#94A3B8] bg-gray-800/30 border-gray-700/50 group-hover:border-[#00C68D]/30 group-hover:text-[#00C68D] select-none cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Spacer buat sisi seberang di Desktop */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
