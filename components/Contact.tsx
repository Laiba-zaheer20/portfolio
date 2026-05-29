export default function Contact() {
  return (
    <section id="contact" className="py-20 px-8 md:px-[8%] bg-white text-center">
      <p className="text-emerald-500 text-xs font-bold tracking-[3px] uppercase mb-2">
        Get In Touch
      </p>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Let&apos;s Connect</h2>
      <p className="text-gray-500 max-w-md mx-auto mb-8">
        Open to software engineering, backend, and data roles.
      </p>
      <div className="flex gap-4 justify-center flex-wrap">
        <a
          href="https://www.linkedin.com/in/laiba-zaheer-9879a51b0/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 text-white px-8 py-3 rounded-md font-bold text-sm hover:bg-emerald-600 transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/Laiba-zaheer20"
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-gray-200 text-gray-600 px-8 py-3 rounded-md font-semibold text-sm hover:border-emerald-500 hover:text-emerald-600 transition-colors"
        >
          GitHub
        </a>
        <a
          href="mailto:zlaiba82@gmail.com"
          className="border-2 border-gray-200 text-gray-600 px-8 py-3 rounded-md font-semibold text-sm hover:border-emerald-500 hover:text-emerald-600 transition-colors"
        >
          Email Me
        </a>
      </div>
    </section>
  );
}
