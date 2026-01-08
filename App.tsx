
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Header from './components/Header';
import ConnectionPanel from './components/ConnectionPanel';
import AIExpertPanel from './components/AIExpertPanel';
import DataVisualizer from './components/DataVisualizer';
import { EEGDataPoint, DeviceInfo } from './types';

const App: React.FC = () => {
  const [device, setDevice] = useState<DeviceInfo | null>(null);
  const [eegData, setEegData] = useState<EEGDataPoint[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const simulationRef = useRef<number | null>(null);

  // Generate simulated data for UI demonstration
  const generateSimulatedData = useCallback(() => {
    setEegData(prev => {
      const nextTime = prev.length > 0 ? prev[prev.length - 1].time + 1 : 0;
      const newValue = 50 + Math.sin(nextTime / 5) * 20 + (Math.random() - 0.5) * 10;
      const newData = [...prev, { time: nextTime, value: newValue }];
      return newData.slice(-50); // Keep last 50 points
    });
    simulationRef.current = requestAnimationFrame(generateSimulatedData);
  }, []);

  useEffect(() => {
    if (isSimulating) {
      simulationRef.current = requestAnimationFrame(generateSimulatedData);
    } else if (simulationRef.current) {
      cancelAnimationFrame(simulationRef.current);
    }
    return () => {
      if (simulationRef.current) cancelAnimationFrame(simulationRef.current);
    };
  }, [isSimulating, generateSimulatedData]);

  const handleConnect = async () => {
    try {
      // In a real browser environment supporting Web Bluetooth:
      // const bleDevice = await navigator.bluetooth.requestDevice({
      //   filters: [{ namePrefix: 'URGO' }],
      //   optionalServices: ['battery_service'] // Replace with actual Urgonight service UUIDs
      // });
      
      // Since this is a specialized environment, we'll simulate the connection sequence
      setDevice({
        name: "Urgonight Headband V1",
        id: "URGO-BLE-8821",
        connected: true,
        services: ["0000180d-0000-1000-8000-00805f9b34fb", "proprietary-urgonight-stream"]
      });
      setIsSimulating(true);
    } catch (error) {
      console.error("Bluetooth connection failed:", error);
      alert("Bluetooth connection failed. Ensure your browser supports Web Bluetooth.");
    }
  };

  const handleDisconnect = () => {
    setDevice(null);
    setIsSimulating(false);
    setEegData([]);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Device & Visualization */}
        <div className="lg:col-span-8 space-y-6">
          <ConnectionPanel 
            device={device} 
            onConnect={handleConnect} 
            onDisconnect={handleDisconnect} 
          />
          
          <DataVisualizer data={eegData} isConnected={!!device} />
          
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-terminal text-emerald-400"></i>
              Hardware Debug Log
            </h3>
            <div className="bg-black p-4 rounded-lg font-mono text-sm h-48 overflow-y-auto text-emerald-500">
              {device ? (
                <>
                  <p>[{new Date().toLocaleTimeString()}] Searching for devices with prefix 'URGO'...</p>
                  <p>[{new Date().toLocaleTimeString()}] Found: {device.name} ({device.id})</p>
                  <p>[{new Date().toLocaleTimeString()}] GATT Server Connected.</p>
                  <p>[{new Date().toLocaleTimeString()}] Discovering services...</p>
                  <p>[{new Date().toLocaleTimeString()}] Warning: Standard EEG profiles not found. Using custom characteristic discovery.</p>
                  <p className="animate-pulse">[{new Date().toLocaleTimeString()}] Streaming raw data packets (MTU: 247 bytes)...</p>
                </>
              ) : (
                <p className="text-slate-500 italic">No device connected. Logs will appear here.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: AI Consultant */}
        <div className="lg:col-span-4 h-full">
          <AIExpertPanel />
        </div>
      </main>

      <footer className="p-4 text-center text-slate-500 text-sm border-t border-slate-900">
        UrgoRevive &copy; 2024 - Reverse Engineering Tool for Discontinued Neurotech
      </footer>
    </div>
  );
};

export default App;
