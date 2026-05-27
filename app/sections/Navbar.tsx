export default function Navbar() {
    return (
      <header className="fixed top-0 left-0 w-full z-50">
  
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
  
          <h1 className="text-2xl font-bold text-blue-600">
            VTST
          </h1>
  
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-700">
  
            <a href="#">About</a>
  
            <a href="#">Products</a>
  
            <a href="#">Gallery</a>
  
            <a href="#">Contact</a>
  
          </nav>
  
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-semibold">
            Get Quote
          </button>
  
        </div>
  
      </header>
    );
  }