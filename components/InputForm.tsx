import React from 'react';
import { CaptionRequest, PlatformType, ToneType } from '../types';
import { LENGTH_OPTIONS, HASHTAG_STRATEGIES } from '../constants';
import { Sparkles, Settings, Target, MessageSquare, Hash } from 'lucide-react';

interface InputFormProps {
  formData: CaptionRequest;
  setFormData: React.Dispatch<React.SetStateAction<CaptionRequest>>;
  onSubmit: () => void;
  isGenerating: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ formData, setFormData, onSubmit, isGenerating }) => {
  
  const handleChange = (field: keyof CaptionRequest, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-gray-100 bg-gray-50/50">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-600" />
          Campaign Details
        </h2>
        <p className="text-sm text-gray-500 mt-1">Configure your AI copywriter</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Context Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <Target className="w-3 h-3" /> Context
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Platform</label>
              <select 
                value={formData.platform}
                onChange={(e) => handleChange('platform', e.target.value)}
                className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500 transition-colors"
              >
                {Object.values(PlatformType).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
              <select 
                value={formData.tone}
                onChange={(e) => handleChange('tone', e.target.value)}
                className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500 transition-colors"
              >
                {Object.values(ToneType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
              <input 
                type="text"
                value={formData.targetAudience}
                onChange={(e) => handleChange('targetAudience', e.target.value)}
                className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="e.g. Young professionals"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Goal</label>
              <input 
                type="text"
                value={formData.goal}
                onChange={(e) => handleChange('goal', e.target.value)}
                className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="e.g. Conversions"
              />
            </div>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Content Details */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
             <MessageSquare className="w-3 h-3" /> Content Info
          </h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product / Service</label>
            <input 
              type="text"
              value={formData.productName}
              onChange={(e) => handleChange('productName', e.target.value)}
              className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Key Message</label>
            <textarea 
              value={formData.keyMessage}
              onChange={(e) => handleChange('keyMessage', e.target.value)}
              rows={2}
              className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Unique Angle</label>
                <input 
                  type="text"
                  value={formData.uniqueAngle}
                  onChange={(e) => handleChange('uniqueAngle', e.target.value)}
                  className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Call to Action</label>
                <input 
                  type="text"
                  value={formData.callToAction}
                  onChange={(e) => handleChange('callToAction', e.target.value)}
                  className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
             </div>
           </div>
        </div>

        <hr className="border-gray-100" />

        {/* Fine Tuning */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <Hash className="w-3 h-3" /> Fine Tuning
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Length</label>
              <div className="flex rounded-lg bg-gray-50 p-1">
                {LENGTH_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleChange('length', opt)}
                    className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-all ${
                      formData.length === opt 
                        ? 'bg-white text-indigo-600 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Hashtags</label>
               <select 
                value={formData.hashtagStrategy}
                onChange={(e) => handleChange('hashtagStrategy', e.target.value)}
                className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                {HASHTAG_STRATEGIES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox"
                checked={formData.useEmojis}
                onChange={(e) => handleChange('useEmojis', e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
              />
              <span className="text-sm text-gray-700">Use Emojis</span>
            </label>
            
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox"
                checked={formData.includeQuestions}
                onChange={(e) => handleChange('includeQuestions', e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
              />
              <span className="text-sm text-gray-700">Ask Question</span>
            </label>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-gray-100 bg-gray-50">
        <button
          onClick={onSubmit}
          disabled={isGenerating}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
              Generating Magic...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Caption
            </>
          )}
        </button>
      </div>
    </div>
  );
};