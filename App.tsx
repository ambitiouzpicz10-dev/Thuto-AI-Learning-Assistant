import React, { useState } from 'react';
import Header from './components/Header';
import AITutor from './components/AITutor';
import ResourceLibrary from './components/ResourceLibrary';
import { examPapers, textbooks, learningTools } from './constants';
import { View } from './types';
import { TutorIcon, PaperIcon, BookIcon, ToolsIcon } from './components/icons';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('tutor');

  const renderContent = () => {
    switch (activeView) {
      case 'tutor':
        return <AITutor />;
      case 'papers':
        return (
          <ResourceLibrary
            title="Past Exam Papers"
            description="Practice with official exam papers from previous years to sharpen your skills."
            items={examPapers}
            icon={<PaperIcon className="w-8 h-8 text-indigo-500" />}
            buttonText="Find Paper"
          />
        );
      case 'textbooks':
        return (
          <ResourceLibrary
            title="Free Textbooks"
            description="Access a wide range of textbooks for all your subjects, completely free."
            items={textbooks}
            icon={<BookIcon className="w-8 h-8 text-indigo-500" />}
            buttonText="View Book"
          />
        );
      case 'tools':
        return (
          <ResourceLibrary
            title="Learning Tools"
            description="Practice and learn with these excellent free online tools and websites."
            items={learningTools}
            icon={<ToolsIcon className="w-8 h-8 text-indigo-500" />}
            buttonText="Visit Site"
          />
        );
      default:
        return <AITutor />;
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="flex-grow overflow-hidden flex flex-col">
        {renderContent()}
      </div>
      <Header activeView={activeView} setActiveView={setActiveView} />
    </div>
  );
};

export default App;
