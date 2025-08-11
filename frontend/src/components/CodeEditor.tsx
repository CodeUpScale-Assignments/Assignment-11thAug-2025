import Editor from '@monaco-editor/react';
import React from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  placeholder?: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language,
  placeholder = 'Paste your code here...'
}) => {
  return (
    <div className="border border-gray-300 rounded-md overflow-hidden">
      <Editor
        height="400px"
        language={language}
        value={value}
        onChange={(value) => onChange(value || '')}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          wordWrap: 'on',
          placeholder: placeholder,
        }}
      />
    </div>
  );
};

export default CodeEditor;
