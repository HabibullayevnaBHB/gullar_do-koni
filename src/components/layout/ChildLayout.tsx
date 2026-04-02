import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
export function ChildLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen flex flex-col bg-yellow-50 font-rounded selection:bg-yellow-200">
      <Header />
      <main className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-6">
        {children}
      </main>
      <Footer />
    </div>;
}