'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
  const pathname = usePathname();

  const sidebarLinks = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/about', label: 'About Us', icon: 'ℹ️' },
    { href: '/projects', label: 'Projects', icon: '📋' },
    { href: '/gallery', label: 'Gallery', icon: '📸' },
    { href: '/get-involved', label: 'Get Involved', icon: '🤝' },
    { href: '/blog', label: 'Blog', icon: '📝' },
    { href: '/contact', label: 'Contact', icon: '📧' },
  ];

  return (
    <aside className="w-64 bg-gray-50 min-h-screen p-6 shadow-lg">
      <div className="sticky top-20">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Links</h2>
        <nav className="space-y-2">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-green-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-green-100 hover:text-green-600'
                }`}
              >
                <span className="text-xl">{link.icon}</span>
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
          <h3 className="font-semibold text-gray-800 mb-2">Make a Difference</h3>
          <p className="text-sm text-gray-600 mb-4">
            Join us in our mission to create positive change in the community.
          </p>
          <Link
            href="/get-involved"
            className="block w-full bg-green-600 text-white text-center py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

