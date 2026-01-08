
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import ConnectionPanel from './components/ConnectionPanel';
import DataVisualizer from './components/DataVisualizer';
import { EEGDataPoint, DeviceInfo } from './types';

const App: React.FC = () => {
  const [device, setDevice] = useState<DeviceInfo | null>(null);
  const [eegData, setEegData] = useState<EEGDataPoint[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isDiscovering, setIsDiscovering] = useState(false);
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
      // Simulation of the connection sequence (initial connection without services)
      setDevice({
        name: "Urgonight Headband V1",
        id: "URGO-BLE-8821",
        connected: true,
        services: []
      });
      setIsSimulating(true);
    } catch (error) {
      console.error("Bluetooth connection failed:", error);
      alert("Bluetooth connection failed. Ensure your browser supports Web Bluetooth.");
    }
  };

  const handleDiscoverServices = async () => {
    if (!device) return;
    setIsDiscovering(true);
    
    // Simulate network/BLE delay for discovery
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setDevice(prev => {
      if (!prev) return null;
      return {
        ...prev,
        services: [
          "00001800-0000-1000-8000-00805f9b34fb (Generic Access)",
          "00001801-0000-1000-8000-00805f9b34fb (Generic Attribute)",
          "0000180f-0000-1000-8000-00805f9b34fb (Battery Service)",
          "6e400001-b5a3-f393-e0a9-e50e24dcca9e (Nordic UART Service)",
          "urgonight-raw-eeg-stream-v1"
        ]
      };
    });
    setIsDiscovering(false);
  };

  const handleDisconnect = () => {
    setDevice(null);
    setIsSimulating(false);
    setEegData([]);
    setIsDiscovering(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow p-4 md:p-8 max-w-5xl mx-auto w-full space-y-6">
        {/* Device & Visualization */}
        <ConnectionPanel 
          device={device} 
          onConnect={handleConnect} 
          onDisconnect={handleDisconnect}
          onDiscoverServices={handleDiscoverServices}
          isDiscovering={isDiscovering}
        />
        
        <DataVisualizer data={eegData} isConnected={!!device} />
        
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-terminal text-emerald-400"></i>
            Hardware Debug Log
          </h3>
          <div className="bg-black p-4 rounded-lg font-mono text-sm h-48 overflow-y-auto text-emerald-500 shadow-inner">
            {device ? (
              <>
                <p>[{new Date().toLocaleTimeString()}] Searching for devices with prefix 'URGO'...</p>
                <p>[{new Date().toLocaleTimeString()}] Found: {device.name} ({device.id})</p>
                <p>[{new Date().toLocaleTimeString()}] GATT Server Connected.</p>
                {isDiscovering && <p className="animate-pulse">[{new Date().toLocaleTimeString()}] Querying GATT Primary Services...</p>}
                {device.services && device.services.length > 0 && (
                  device.services.map((s, i) => (
                    <p key={i} className="text-blue-400">[{new Date().toLocaleTimeString()}] Service Discovered: {s}</p>
                  ))
                )}
                <p className="animate-pulse">[{new Date().toLocaleTimeString()}] Streaming raw data packets (MTU: 247 bytes)...</p>
              </>
            ) : (
              <p className="text-slate-500 italic">No device connected. Logs will appear here.</p>
            )}
          </div>
        </div>
      </main>

      <footer className="p-4 text-center text-slate-500 text-sm border-t border-slate-900">
        UrgoRevive &copy; 2024 - Reverse Engineering Tool for Discontinued Neurotech
      </footer>
    </div>
  );
};

export default App;
