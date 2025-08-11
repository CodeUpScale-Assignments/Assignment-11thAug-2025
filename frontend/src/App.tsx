import React, { useEffect, useState } from 'react';
import CodeEditor from './components/CodeEditor';
import Header from './components/Header';
import LanguageSelector from './components/LanguageSelector';
import RefactorButton from './components/RefactorButton';
import ResultsPanel from './components/ResultsPanel';
import { getSupportedLanguages, refactorCode } from './services/api';
import { Language, RefactorResult } from './types';

function App() {
  const [sourceCode, setSourceCode] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [result, setResult] = useState<RefactorResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadLanguages();
  }, []);

  const loadLanguages = async () => {
    try {
      const response = await getSupportedLanguages();
      setLanguages(response.languages);
      if (response.languages.length > 0) {
        setSelectedLanguage(response.languages[0]);
      }
    } catch (err) {
      setError('Failed to load supported languages');
    }
  };

  const handleRefactor = async () => {
    if (!sourceCode.trim() || !selectedLanguage) {
      setError('Please enter some code and select a language');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await refactorCode({
        code: sourceCode,
        language: selectedLanguage.id,
        refactoring_type: 'general',
        additional_context: ''
      });
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to refactor code');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold mb-4">Original Code</h2>
            <LanguageSelector
              languages={languages}
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
            />
            <CodeEditor
              value={sourceCode}
              onChange={setSourceCode}
              language={selectedLanguage?.id || 'plaintext'}
            />
            <RefactorButton
              onClick={handleRefactor}
              isLoading={isLoading}
              disabled={!sourceCode.trim() || !selectedLanguage}
            />
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold mb-4">Refactored Code</h2>
            {error && <div className="text-red-600 mb-4">{error}</div>}
            {isLoading && <div>Refactoring...</div>}
            {result && <ResultsPanel result={result} />}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
