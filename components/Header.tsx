'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useState } from 'react';
import { Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';

export default function Header() {
  const { user, userData, loading, isAdmin } = useAuth();
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error('[v0] Logout error:', error);
    }
  };

  return (
    <header className="bg-secondary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-xl text-primary hover:text-accent transition-colors">
            Teletalk Payment
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            {!loading && (
              <>
                {user ? (
                  <>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="flex items-center gap-2 hover:text-primary transition-colors"
                      >
                        <LayoutDashboard size={20} />
                        Admin Panel
                      </Link>
                    )}
                    <div className="relative">
                      <button
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                        className="flex items-center gap-2 hover:text-primary transition-colors"
                      >
                        <User size={20} />
                        {userData?.name || 'Profile'}
                      </button>
                      {showProfileMenu && (
                        <div className="absolute right-0 mt-2 w-48 bg-white text-foreground rounded-lg shadow-lg overflow-hidden z-50">
                          <Link
                            href="/dashboard"
                            className="block px-4 py-2 hover:bg-primary hover:text-white transition-colors"
                          >
                            Dashboard
                          </Link>
                          <Link
                            href="/profile"
                            className="block px-4 py-2 hover:bg-primary hover:text-white transition-colors"
                          >
                            My Profile
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 hover:bg-accent hover:text-white transition-colors flex items-center gap-2"
                          >
                            <LogOut size={16} />
                            Logout
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="hover:text-primary transition-colors">
                      Login
                    </Link>
                    <Link
                      href="/register"
                      className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-accent transition-colors"
                    >
                      Register
                    </Link>
                  </>
                )}
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setShowMenu(!showMenu)}
          >
            {showMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {showMenu && (
          <nav className="md:hidden pb-4 border-t border-white/20">
            {!loading && (
              <>
                {user ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="block py-2 px-4 hover:bg-white/10 transition-colors rounded mt-2"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      className="block py-2 px-4 hover:bg-white/10 transition-colors rounded"
                    >
                      My Profile
                    </Link>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="block py-2 px-4 hover:bg-white/10 transition-colors rounded"
                      >
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left py-2 px-4 hover:bg-white/10 transition-colors rounded mt-2 flex items-center gap-2"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="block py-2 px-4 hover:bg-white/10 transition-colors rounded mt-2"
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      className="block py-2 px-4 hover:bg-white/10 transition-colors rounded"
                    >
                      Register
                    </Link>
                  </>
                )}
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
