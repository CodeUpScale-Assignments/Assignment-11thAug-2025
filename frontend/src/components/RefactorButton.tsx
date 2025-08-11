import React from 'react';

interface RefactorButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
}

const RefactorButton: React.FC<RefactorButtonProps> = ({
  onClick,
  isLoading,
  disabled,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
        disabled || isLoading
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
          : 'bg-primary-600 text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
      }`}
    >
      {isLoading ? (
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
          Refactoring...
        </div>
      ) : (
        'Refactor Code'
      )}
    </button>
  );
};

export default RefactorButton;
