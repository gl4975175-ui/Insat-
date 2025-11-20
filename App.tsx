import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { PreviewCard } from './components/PreviewCard';
import { INITIAL_FORM_STATE } from './constants';
import { CaptionRequest } from './types';
import { generateCaption } from './services/geminiService';
import { Wand2 } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState<CaptionRequest>(INITIAL_FORM_STATE);
  const [generatedContent, setGeneratedContent] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateCaption(formData);
      setGeneratedContent(result);
    } catch (error) {
      console.error("Failed to generate", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg">
                <Wand2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                InstaGen AI
              </span>
            </div>
            <div className="flex items-center">
              <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                Powered by Gemini 2.5
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8rem)] min-h-[600px]">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-5 h-full">
            <InputForm 
              formData={formData} 
              setFormData={setFormData} 
              onSubmit={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right Column: Preview */}
          <div className="lg:col-span-7 h-full">
            <PreviewCard 
              content={generatedContent} 
              platform={formData.platform}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;