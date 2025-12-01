export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          <div>
            <a href="/" className="text-2xl font-bold text-gray-800">
              MyMonkMindset
            </a>
          </div>
          <div className="hidden md:block">
            <ul className="flex items-center space-x-8">
              <li>
                <a
                  href="#features"
                  className="text-gray-600 hover:text-gray-800"
                >
                  Features
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
