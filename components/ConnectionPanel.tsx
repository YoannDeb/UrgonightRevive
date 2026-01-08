
import React from 'react';
import { DeviceInfo } from '../types';

interface ConnectionPanelProps {
  device: DeviceInfo | null;
  onConnect: () => void;
  onDisconnect: () => void;
  onDiscoverServices: () => void;
  isDiscovering: boolean;
}

const ConnectionPanel: React.FC<ConnectionPanelProps> = ({ 
  device, 
  onConnect, 
  onDisconnect, 
  onDiscoverServices,
  isDiscovering
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <i className="fas fa-bluetooth text-blue-400"></i>
            Device Status
          </h2>
          <p className="text-slate-400 text-sm">
            {device 
              ? `Connected to ${device.name}` 
              : "No headset detected. Please power on your Urgonight device."}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {device ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end mr-2">
                <span className="text-xs font-mono text-emerald-400 uppercase">Signal Strength</span>
                <div className="flex gap-1">
                  <div className="w-2 h-4 bg-emerald-500 rounded-sm"></div>
                  <div className="w-2 h-4 bg-emerald-500 rounded-sm"></div>
                  <div className="w-2 h-4 bg-emerald-500 rounded-sm"></div>
                  <div className="w-2 h-4 bg-slate-700 rounded-sm"></div>
                </div>
              </div>
              <button 
                onClick={onDisconnect}
                className="bg-red-500/10 hover:bg-red-500/20 text-red-500 px-4 py-2 rounded-lg font-semibold transition-colors border border-red-500/20 text-sm"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button 
              onClick={onConnect}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5"
            >
              Scan for Headset
            </button>
          )}
        </div>
      </div>

      {device && (
        <div className="mt-6 pt-6 border-t border-slate-800 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 bg-slate-800/50 rounded-lg">
              <span className="text-xs text-slate-500 block">Battery</span>
              <span className="font-bold text-slate-200">82%</span>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg">
              <span className="text-xs text-slate-500 block">Sample Rate</span>
              <span className="font-bold text-slate-200">256 Hz</span>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg">
              <span className="text-xs text-slate-500 block">MAC Address</span>
              <span className="font-bold font-mono text-slate-200 text-sm">C4:7F:51:B2:04</span>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg">
              <span className="text-xs text-slate-500 block">GATT MTU</span>
              <span className="font-bold text-slate-200">247</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <i className="fas fa-list-ul"></i>
                Discovered GATT Services
              </h4>
              {(!device.services || device.services.length === 0) && (
                <button 
                  onClick={onDiscoverServices}
                  disabled={isDiscovering}
                  className="text-xs bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 text-white px-3 py-1.5 rounded-md font-bold transition-colors flex items-center gap-2"
                >
                  {isDiscovering ? (
                    <><i className="fas fa-circle-notch fa-spin"></i> Discovering...</>
                  ) : (
                    <><i className="fas fa-search"></i> Discover Services</>
                  )}
                </button>
              )}
            </div>
            
            <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
              {device.services && device.services.length > 0 ? (
                <ul className="divide-y divide-slate-800">
                  {device.services.map((service, index) => (
                    <li key={index} className="px-4 py-2 text-xs font-mono text-blue-300 flex items-center gap-3">
                      <i className="fas fa-cube text-slate-600"></i>
                      {service}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-6 text-center text-slate-600 text-sm italic">
                  {isDiscovering ? "Polling device for services..." : "No services discovered yet. Click the button above to query GATT profiles."}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnectionPanel;
