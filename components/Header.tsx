import React from 'react';
import { View } from '../types';
import { TutorIcon, PaperIcon, BookIcon, ToolsIcon, AmbitiouzPicxLogo } from './icons';

interface HeaderProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'tutor', label: 'AI Tutor', icon: <TutorIcon /> },
    { id: 'papers', label: 'Papers', icon: <PaperIcon /> },
    { id: 'textbooks', label: 'Textbooks', icon: <BookIcon /> },
    { id: 'tools', label: 'Tools', icon: <ToolsIcon /> },
  ];

  return (
    <footer className="bg-white dark:bg-gray-800 shadow-t-lg border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-around h-16">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={`flex flex-col items-center justify-center w-full text-sm font-medium transition-colors duration-200 ${
                activeView === item.id
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400'
              }`}
            >
              <div className="w-6 h-6 mb-1">{item.icon}</div>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <div className="flex justify-center items-center pb-2 text-xs text-gray-500 dark:text-gray-400">
          <span>Developed by</span>
          <a href="#" target="_blank" rel="noopener noreferrer" className="ml-2">
            <AmbitiouzPicxLogo className="h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Header;
