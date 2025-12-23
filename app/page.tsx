export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">MyApp</h1>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition">About</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition">Services</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white">
              Welcome to Tailwind CSS 4.1
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Build beautiful, responsive interfaces with the power of Tailwind CSS. Get started with modern styling in seconds.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition transform hover:scale-105">
                Get Started
              </button>
              <button className="px-8 py-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 rounded-lg font-semibold hover:bg-indigo-50 dark:hover:bg-gray-700 transition">
                Learn More
              </button>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg p-8 space-y-4">
            <div className="h-64 bg-gradient-to-br from-indigo-200 to-blue-200 dark:from-indigo-900 dark:to-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 dark:text-gray-300 text-lg">Beautiful Hero Image</span>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Responsive', 'Fast', 'Modern'].map((feature, i) => (
            <div key={i} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-indigo-600 dark:text-indigo-400 text-xl font-bold">{i + 1}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature}</h3>
              <p className="text-gray-600 dark:text-gray-300">Build amazing experiences with Tailwind CSS</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 MyApp. Built with Tailwind CSS 4.1</p>
        </div>
      </footer>
    </div>
  );
}
