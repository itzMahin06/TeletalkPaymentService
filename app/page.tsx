import Link from 'next/link';
import { ArrowRight, Shield, FileUp, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Teletalk Payment Service
          </h1>
          <p className="text-lg sm:text-xl mb-8 text-white/90">
            Manage your orders, upload documents, and track payments all in one place
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors gap-2"
            >
              Get Started <ArrowRight size={20} />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors gap-2"
            >
              Login <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white border border-border rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                <Shield className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                Secure Login
              </h3>
              <p className="text-center text-foreground/70">
                Secure registration and login with Firebase authentication
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border border-border rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                <FileUp className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                Document Upload
              </h3>
              <p className="text-center text-foreground/70">
                Upload PDF documents securely and manage them easily
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border border-border rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                Admin Management
              </h3>
              <p className="text-center text-foreground/70">
                Admins can manage all users and orders with ease
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-lg mb-8 text-white/90">
            Create your account today and start managing your orders
          </p>
          <Link
            href="/register"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent transition-colors"
          >
            Create Account
          </Link>
        </div>
      </section>
    </div>
  );
}
