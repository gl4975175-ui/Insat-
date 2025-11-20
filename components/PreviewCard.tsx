import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Copy, Check } from 'lucide-react';

interface PreviewCardProps {
  content: string;
  platform: string;
}

export const PreviewCard: React.FC<PreviewCardProps> = ({ content, platform }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Simple formatter to handle line breaks from API response
  const formattedContent = content.split('\n').map((line, i) => (
    <React.Fragment key={i}>
      {line}
      {i !== content.split('\n').length - 1 && <br />}
    </React.Fragment>
  ));

  return (
    <div className="h-full flex flex-col">
       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
         
         {/* Header/Preview Title */}
         <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Preview</h2>
              <p className="text-sm text-gray-500">See how it looks on {platform}</p>
            </div>
            {content && (
              <button 
                onClick={handleCopy}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${copied ? 'bg-green-100 text-green-700' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'}`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            )}
         </div>

         {/* Preview Area */}
         <div className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-8 flex items-center justify-center">
            
            {/* Mobile Device Mockup */}
            <div className="w-full max-w-sm bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
              
              {/* Post Header */}
              <div className="flex items-center justify-between p-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[2px]">
                    <div className="w-full h-full rounded-full bg-white border-2 border-transparent overflow-hidden">
                      <img src="https://picsum.photos/64/64" alt="User" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">your_brand_official</p>
                    <p className="text-[10px] text-gray-500">Sponsored</p>
                  </div>
                </div>
                <MoreHorizontal className="w-5 h-5 text-gray-500" />
              </div>

              {/* Post Image Placeholder */}
              <div className="aspect-square bg-gray-100 relative group cursor-pointer">
                <img src="https://picsum.photos/800/800" alt="Post content" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
              </div>

              {/* Action Bar */}
              <div className="p-3 pb-2">
                <div className="flex justify-between mb-2">
                  <div className="flex gap-4">
                    <Heart className="w-6 h-6 text-gray-800 hover:text-red-500 cursor-pointer transition-colors" />
                    <MessageCircle className="w-6 h-6 text-gray-800 cursor-pointer" />
                    <Send className="w-6 h-6 text-gray-800 cursor-pointer" />
                  </div>
                  <Bookmark className="w-6 h-6 text-gray-800 cursor-pointer" />
                </div>
                <p className="text-xs font-semibold text-gray-900 mb-1">2,453 likes</p>
                
                {/* Caption Text */}
                <div className="text-sm text-gray-800 leading-relaxed">
                  <span className="font-semibold mr-2">your_brand_official</span>
                  {content ? (
                    <span className="whitespace-pre-wrap">{formattedContent}</span>
                  ) : (
                    <span className="text-gray-400 italic">Your AI-generated caption will appear here...</span>
                  )}
                </div>
                
                <p className="text-[10px] text-gray-400 mt-2 uppercase">2 HOURS AGO</p>
              </div>
            </div>
         </div>
       </div>
    </div>
  );
};