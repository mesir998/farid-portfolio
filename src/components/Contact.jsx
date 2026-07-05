const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-[#0B1121]">
      <div className="px-4 mx-auto max-w-3xl text-center sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="mb-6 text-4xl font-extrabold text-white md:text-5xl">
          Let's Work{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-[#00C68D]">
            Together
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mb-10 text-lg leading-relaxed text-[#94A3B8]">
          Saya saat ini terbuka untuk kesempatan kerja{" "}
          <span className="font-semibold text-white">Full-time</span> maupun{" "}
          <span className="font-semibold text-white">Freelance</span>. Jika Anda
          mencari developer yang antusias dan siap belajar, mari berdiskusi!
        </p>

        {/* Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 mb-10 sm:flex-row">
          <a
            href="mailto:akbarfarid58@gmail.com"
            className="flex items-center gap-2 px-8 py-3 font-semibold text-white transition-all rounded-full bg-gradient-to-r from-blue-500 to-[#00C68D] hover:shadow-lg hover:shadow-[#00C68D]/30 hover:scale-105"
          >
            Say Hello lewat Email 👋
          </a>
          <a
            href="https://wa.me/62895385246877" // Ganti pake nomor WA lu bre
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-8 py-3 font-semibold text-white transition-all border border-gray-600 rounded-full hover:bg-gray-800 hover:border-gray-400"
          >
            Chat via WhatsApp 💬
          </a>
        </div>

        {/* Manual Email */}
        <div className="text-sm text-[#94A3B8]">
          <p>atau email manual ke:</p>
          <a
            href="mailto:akbarfarid58@gmail.com"
            className="inline-block mt-1 font-medium text-[#00C68D] hover:underline"
          >
            akbarfarid58@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
