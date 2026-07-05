import ePerpus from "../assets/e-perpus.png";
import temanCater from "../assets/temancater.jpeg";

const Projects = () => {
  const projects = [
    {
      title: "TemanCater Web Application",
      description:
        "Sistem Catering berbasis web yang memudahkan pengguna untuk memesan makanan dan minuman secara online. Dilengkapi fitur manajemen menu, pemesanan, dan pembayaran.",
      image: temanCater,
      techStack: ["Laravel", "JavaScript", "Bootstrap"],
      liveLink: "https://temancater.com/",
      githubLink: "https://github.com/mesir998/Capstone.git",
    },
    {
      title: "THESIS PROJECT",
      description:
        "Sistem perpustakaan Full-Stack dengan React & Express. Dilengkapi fitur Progressive Web App (PWA), algoritma Content-Based Filtering untuk rekomendasi buku, dan integrasi notifikasi WhatsApp real-time.",
      image: ePerpus,
      techStack: ["React.js", "Express.js", "PWA", "Tailwind CSS"],
      liveLink: "https://e-perpus.netlify.app/",
      githubLink:
        "https://github.com/mesir998/E-Perpus-SMA-KI-HAJAR-DEWANTORO-KOTA-TANGERANG.git",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-[#0B1121]">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl text-white">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#00C68D]">
              Projects
            </span>
          </h2>
          <div className="w-16 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-blue-500 to-[#00C68D]"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden transition-all duration-300 border rounded-2xl bg-gray-900/40 border-gray-800/80 hover:border-[#00C68D]/50 hover:shadow-2xl hover:shadow-[#00C68D]/10 group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden bg-gray-800 sm:h-64">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content Container */}
              <div className="flex flex-col flex-grow p-6">
                <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-[#00C68D] select-none cursor-default">
                  {project.title}
                </h3>
                <p className="flex-grow mt-3 text-lg leading-relaxed text-[#94A3B8] select-none cursor-default">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.techStack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      // Nah, ini class tambahannya bre biar kursornya aman 👇
                      className="px-3 py-1 text-xs font-medium text-blue-300 border rounded-full bg-blue-900/20 border-blue-800/50 select-none cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4 mt-8">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2 text-sm font-semibold text-white transition-colors rounded-lg bg-[#00C68D] hover:bg-teal-500"
                  >
                    Live Preview
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2 text-sm font-semibold transition-colors border rounded-lg text-[#94A3B8] border-gray-700 hover:text-white hover:bg-gray-800"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
