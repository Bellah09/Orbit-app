import { liveProvider } from './liveProvider';
import { mockProvider } from './mockProvider';
import { FootballProvider } from './provider';

// Set EXPO_PUBLIC_DATA_MODE=live in .env when the backend exists. Default is mock.
const mode = process.env.EXPO_PUBLIC_DATA_MODE ?? 'mock';
export const provider: FootballProvider = mode === 'live' ? liveProvider : mockProvider;
