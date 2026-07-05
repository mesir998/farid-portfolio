import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import foto_gex from "../assets/foto_gex.png";

const Home = () => {
  return (
    <>
      <div
        id="home"
        className="flex items-center min-h-screen px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 pt-20"
      >
        <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="order-2 text-left lg:order-1">
            <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-blue-400 bg-blue-900/30 rounded-full border border-blue-800/50 select-none cursor-default">
              Available for Hire
            </div>

            {/* Headline Utama */}
            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl select-none cursor-default">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#00C68D]">
                Farid Akbar
              </span>{" "}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C68D] to-teal-400">
                Ishaq Maulana
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="max-w-lg mt-6 text-lg text-[#94A3B8] md:text-xl select-none cursor-default">
              Informatics Engineering Graduate & Frontend Developer.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#projects"
                className="px-8 py-3 font-semibold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30"
              >
                Lihat Project
              </a>
              <a
                href="/Farid_Akbar_Ishaq_Maulana_CV.pdf"
                download="Farid_Akbar_Ishaq_Maulana_CV.pdf"
                className="px-8 py-3 font-semibold transition-all border-2 rounded-lg text-[#94A3B8] border-gray-700 hover:text-white hover:border-gray-500 hover:bg-gray-800/50"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Bagian Kanan: Foto Profil */}
          <div className="flex justify-center order-1 lg:order-2 lg:justify-end">
            <div className="relative w-72 h-[22rem] md:w-80 md:h-[28rem] lg:w-96 lg:h-[32rem]">
              <div className="absolute inset-0 rounded-full blur-3xl bg-gradient-to-tr from-blue-600/20 to-[#00C68D]/20"></div>

              {/* Foto*/}

              <img
                src={foto_gex}
                alt="Profile"
                className="relative object-contain w-full h-full drop-shadow-2xl select-none"
              />
            </div>
          </div>
        </div>
      </div>

      <About />

      <Experience />

      <Projects />

      <Contact />

      <Footer />
    </>
  );
};

export default Home;
