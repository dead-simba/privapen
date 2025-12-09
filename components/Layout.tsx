import React from 'react';
import { APP_NAME } from '../constants';
import { Lock, Code2 } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  actions?: React.ReactNode;
  hideNav?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, actions, hideNav = false }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {!hideNav && (
        <header className="border-b border-slate-700 bg-surface/50 backdrop-blur-md sticky top-0 z-10 h-14">
          <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
            <div className="flex items-center space-x-2 text-white cursor-pointer" onClick={() => window.location.hash = ''}>
              <div className="bg-blue-600 p-1.5 rounded-md">
                <Code2 size={20} className="text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">{APP_NAME}</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {actions}
            </div>
          </div>
        </header>
      )}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {children}
      </main>
    </div>
  );
};