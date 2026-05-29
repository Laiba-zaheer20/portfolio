export default function Navbar() {
  const links = ['About', 'Skills', 'Projects', 'Contact'];

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
        <span className="font-bold text-white text-lg tracking-tight">
          Laiba{' '}
          <span className="text-emerald-500">Zaheer</span>{' '}
          <span className="text-gray-400 font-normal">Portfolio</span>
        </span>
        <div className="flex gap-8">
          {links.map((item) => (
            <a
              key={item}
              href={`/#${item.toLowerCase()}`}
              className="text-gray-400 hover:text-emerald-500 text-sm font-medium transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
