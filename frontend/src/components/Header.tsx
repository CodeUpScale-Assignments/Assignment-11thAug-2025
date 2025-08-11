import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Code Refactoring Assistant
            </h1>
            <p className="text-gray-600 mt-1">
              AI-powered code refactoring with OpenAI
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              Powered by GPT-4
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
