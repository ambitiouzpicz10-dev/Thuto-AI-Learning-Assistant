import React, { useState, useMemo } from 'react';
import { ResourceItem } from '../types';
import ResourceCard from './ResourceCard';
import { SearchIcon } from './icons';

interface ResourceLibraryProps {
  title: string;
  description: string;
  items: ResourceItem[];
  icon: React.ReactNode;
  buttonText: string;
}

const ResourceLibrary: React.FC<ResourceLibraryProps> = ({ title, description, items, icon, buttonText }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    return items.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [items, searchTerm]);

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="text-center mb-8">
            <div className="inline-block bg-indigo-100 dark:bg-indigo-900/50 p-3 rounded-full mb-4">
                {icon}
            </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </div>

        <div className="mb-8 sticky top-0 bg-gray-100 dark:bg-gray-900 py-4 z-10">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={`Search ${title.toLowerCase()}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-2 pl-10 pr-3 text-sm placeholder:text-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <ResourceCard key={item.id} item={item} buttonText={buttonText} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">No results found</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Try adjusting your search term.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourceLibrary;
