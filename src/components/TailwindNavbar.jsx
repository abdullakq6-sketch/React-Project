export default function Navbar() {
  const navigation = [
    { name: 'Dashboard', href: '#' },
    { name: 'Team', href: '#' },
    { name: 'Projects', href: '#' },
    { name: 'Calendar', href: '#' },
  ]

  return (
    <nav className="bg-gray-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-white font-bold text-lg">
          MyApp
        </div>

        {/* Links */}
        <div className="flex space-x-6">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-300 hover:text-white text-sm font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Profile */}
        {/* <div>
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
            alt="profile"
            className="w-8 h-8 rounded-full"
          />
        </div> */}
      </div>
    </nav>
  )
}