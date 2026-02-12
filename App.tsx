
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { CodeInputForm } from './components/CodeInputForm';
import { ResponseDisplay } from './components/ResponseDisplay';
import { getCodeAnalysis } from './services/geminiService';
import type { AnalysisParams } from './types';

const App: React.FC = () => {
  const [response, setResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (params: AnalysisParams) => {
    setIsLoading(true);
    setError(null);
    setResponse('');
    try {
      const result = await getCodeAnalysis(params);
      setResponse(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-200 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2 flex flex-col">
          <CodeInputForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
        <div className="lg:w-1/2 flex flex-col">
          <ResponseDisplay response={response} isLoading={isLoading} error={error} />
        </div>
      </main>
    </div>
  );
};

export default App;
