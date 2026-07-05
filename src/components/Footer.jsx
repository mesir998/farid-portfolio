const Footer = () => {
  
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="pt-16 pb-8 bg-black border-t border-gray-800/60">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-8">
          
          <div className="md:col-span-5 lg:col-span-6">
            <h3 className="mb-4 text-2xl font-bold text-white select-none cursor-default">
              Farid Akbar Ishaq Maulana<span className="text-blue-500">.</span>
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-[#94A3B8] select-none cursor-default">
              Seorang Web Developer yang berfokus membangun pengalaman digital
              yang fungsional dan estetis. Terbuka untuk kolaborasi dan proyek
              baru.
            </p>
          </div>

          {/* Kolom 2: Quick Links */}
          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="mb-4 font-bold text-white select-none cursor-default">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-[#94A3B8]">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleScroll(e, "home")}
                  className="transition-colors hover:text-[#00C68D]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScroll(e, "about")}
                  className="transition-colors hover:text-[#00C68D]"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e) => handleScroll(e, "projects")}
                  className="transition-colors hover:text-[#00C68D]"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleScroll(e, "contact")}
                  className="transition-colors hover:text-[#00C68D]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Connect (Socials) */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="mb-4 font-bold text-white select-none cursor-default">
              Connect
            </h4>
            <div className="flex gap-4">
              {/* GitHub */}
              <a
                href="https://github.com/mesir998"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center transition-colors bg-gray-900 border rounded-full w-11 h-11 border-gray-800 text-[#94A3B8] hover:text-white hover:border-[#00C68D] hover:bg-gray-800"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/farid-akbar-ishaq-maulana"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center transition-colors bg-gray-900 border rounded-full w-11 h-11 border-gray-800 text-[#94A3B8] hover:text-white hover:border-[#00C68D] hover:bg-gray-800"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              {/* Email */}
              <a
                href="mailto:akbarfarid58@gmail.com"
                className="flex items-center justify-center transition-colors bg-gray-900 border rounded-full w-11 h-11 border-gray-800 text-[#94A3B8] hover:text-white hover:border-[#00C68D] hover:bg-gray-800"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  ></path>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="w-full h-px mt-16 mb-8 bg-gray-800/80"></div>

        {/* Copyright & Built With */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm md:flex-row text-[#94A3B8] select-none cursor-default">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">
              Farid Akbar Ishaq Maulana
            </span>
            . All rights reserved.
          </p>
          <p>
            Built with{" "}
            <span className="font-semibold text-white">React.js</span> &{" "}
            <span className="font-semibold text-blue-500">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
