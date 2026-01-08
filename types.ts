
export interface EEGDataPoint {
  time: number;
  value: number;
}

export interface DeviceInfo {
  name: string | null;
  id: string;
  connected: boolean;
  services?: string[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
