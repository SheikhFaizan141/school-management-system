import React, { ReactNode } from 'react';
import { Link } from '@inertiajs/react';

interface FeeManagementLayoutProps {
  children: ReactNode;
}

const FeeManagementLayout: React.FC<FeeManagementLayoutProps> = ({ children }) => {
  const navigation = [
    { name: 'Classes', href: '/fee-management/classes' },
    { name: 'Students', href: '/fee-management/students' },
    { name: 'Payments', href: '/fee-management/payments' },
    { name: 'Reports', href: '/fee-management/reports' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};

export default FeeManagementLayout;