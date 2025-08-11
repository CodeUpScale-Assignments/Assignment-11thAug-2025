import React from 'react';
import { RefactorResult } from '../types';

interface ResultsPanelProps {
  result: RefactorResult;
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      {/* Refactored Code */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-medium text-gray-900">Refactored Code</h3>
          <button
            onClick={() => copyToClipboard(result.refactored_code)}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Copy Code
          </button>
        </div>
        <div className="bg-gray-900 rounded-md p-4 overflow-x-auto">
          <pre className="text-green-400 text-sm font-mono">
            <code>{result.refactored_code}</code>
          </pre>
        </div>
      </div>

      {/* Explanation */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Explanation</h3>
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
          <p className="text-blue-800">{result.explanation}</p>
        </div>
      </div>

      {/* Improvements */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Improvements Made</h3>
        <ul className="space-y-2">
          {result.improvements.map((improvement, index) => (
            <li key={index} className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">{improvement}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ResultsPanel;
