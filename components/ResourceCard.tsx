import React from 'react';
import { ResourceItem } from '../types';
import { ExternalLinkIcon } from './icons';

interface ResourceCardProps {
  item: ResourceItem;
  buttonText: string;
}

const subjectColors: { [key: string]: string } = {
    'Mathematics': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'Physical Sciences': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    'Life Sciences': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    'History': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    'Geography': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300',
    'English HL': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    'Accounting': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300',
    'Business Studies': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
};


const ResourceCard: React.FC<ResourceCardProps> = ({ item, buttonText }) => {
  const colorClass = subjectColors[item.subject] || 'bg-gray-100 text-gray-800';

  return (
    <div className="group flex flex-col justify-between h-full bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
                {item.subject}
            </span>
            {item.year && (
                <span className="text-xs text-gray-500 dark:text-gray-400">{item.year}</span>
            )}
        </div>
        <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
          {item.title}
        </h3>
        {item.description && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {item.description}
            </p>
        )}
      </div>
      <div className="p-5 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
        >
          <ExternalLinkIcon className="w-4 h-4 mr-2" />
          {buttonText}
        </a>
      </div>
    </div>
  );
};

export default ResourceCard;
