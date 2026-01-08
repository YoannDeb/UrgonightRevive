
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { AnalysisStatus } from '../types';

const AIExpertPanel: React.FC = () => {
  const [prompt, setPrompt] = useState('How can I find the UUID of the Urgonight EEG stream using nRF Connect? Should I use Python or modify the original APK?');
  const [response, setResponse] = useState<string | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);

  const consultExpert = async () => {
    if (!prompt.trim()) return;

    setStatus(AnalysisStatus.LOADING);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `You are a world-class hardware reverse engineer specializing in BLE and EEG devices. 
        The user is trying to read data from a discontinued headset called "Urgonight".
        
        Question: ${prompt}
        
        Provide a technical roadmap. Compare the pros and cons of recreating an app in Python (using libraries like 'bleak' or 'BrainFlow') 
        vs. modifying the original Android app (APK decompression/smali). Recommend Python for speed.`,
      });

      setResponse(result.text || "No response received.");
      setStatus(AnalysisStatus.SUCCESS);
    } catch (error) {
      console.error("AI Consultation failed:", error);
      setStatus(AnalysisStatus.ERROR);
      setResponse("Consultation error. Ensure your environment is correctly configured.");
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl h-full flex flex-col shadow-2xl overflow-hidden">
      <div className="bg-emerald-500/10 p-4 border-b border-emerald-500/20">
        <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
          <i className="fas fa-user-robot"></i>
          Gemini Hardware Expert
        </h3>
        <p className="text-xs text-emerald-500/70 font-medium">Protocol Decoding & Reverse Engineering Support</p>
      </div>

      <div className="flex-grow p-4 overflow-y-auto space-y-4">
        {response ? (
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 prose prose-invert max-w-none text-sm leading-relaxed">
            <div className="whitespace-pre-wrap">{response}</div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-40 p-8">
            <i className="fas fa-microchip text-4xl mb-4"></i>
            <p className="text-sm">Ask about GATT services, Python implementations, or APK analysis strategies.</p>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-800/30 border-t border-slate-800">
        <textarea 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none resize-none h-24 mb-3"
          placeholder="Enter your question..."
        />
        <button 
          onClick={consultExpert}
          disabled={status === AnalysisStatus.LOADING}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          {status === AnalysisStatus.LOADING ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Analyzing...
            </>
          ) : (
            <>
              <i className="fas fa-paper-plane"></i>
              Consult AI Expert
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AIExpertPanel;
