
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Sparkles, Send, Loader2, X } from 'lucide-react';

const StyleAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAskAI = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are Aura AI, a professional interior stylist for Aura Interior Ghana. Provide concise, elegant, and expert styling advice for the following request: ${prompt}. Focus on luxurious aesthetics, modern trends, and mention furniture categories like Sofas, Tables, and Accent Pieces.`,
        config: {
          temperature: 0.7,
        }
      });
      setResponse(result.text || "I couldn't generate a styling tip at the moment. Please try again.");
    } catch (error) {
      console.error("AI Error:", error);
      setResponse("Our stylist is currently busy sourcing new collections. Please try again later!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-40 bg-[#2D2D2D] text-[#C5A059] p-3 rounded-full shadow-2xl hover:scale-105 transition-all flex items-center space-x-2 px-5"
      >
        <Sparkles size={20} />
        <span className="text-xs font-bold uppercase tracking-wider hidden md:block">Aura AI Stylist</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-[#FDFBF7] w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-stone-200">
            <div className="bg-[#2D2D2D] p-6 flex justify-between items-center">
              <div>
                <h3 className="text-[#C5A059] font-bold serif text-xl">Aura AI Stylist</h3>
                <p className="text-stone-400 text-xs uppercase tracking-widest mt-1">Get Instant Decor Advice</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-white">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6">
              {!response ? (
                <div className="space-y-4">
                  <p className="text-sm text-stone-600 italic">"How can I help you transform your space today?"</p>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="E.g. What colors go well with an emerald green sofa?"
                    className="w-full bg-white border border-stone-200 rounded-xl p-4 text-sm focus:ring-1 focus:ring-[#C5A059] outline-none min-h-[120px] resize-none"
                  />
                  <button
                    disabled={isLoading}
                    onClick={handleAskAI}
                    className="w-full bg-[#C5A059] text-white py-3 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2 hover:bg-[#b08e4d] transition-colors disabled:opacity-50"
                  >
                    {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    <span>{isLoading ? 'Styling...' : 'Get Advice'}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-white p-5 rounded-xl border border-stone-100 text-stone-800 text-sm leading-relaxed max-h-[300px] overflow-y-auto">
                    {response}
                  </div>
                  <button
                    onClick={() => { setResponse(null); setPrompt(''); }}
                    className="text-[#C5A059] text-xs font-bold uppercase tracking-widest hover:underline"
                  >
                    Ask another question
                  </button>
                </div>
              )}
            </div>
            <div className="bg-stone-100 p-3 text-[10px] text-center text-stone-400 uppercase tracking-tighter">
              Powered by Aura AI • Gemini 3.0
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StyleAssistant;
