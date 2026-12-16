import { FootballProvider } from './provider';

// TODO: implement against our own API (which reads from API-Football via the ingestion service).
// The app should never call API-Football directly: keys stay on the server.
const notReady = () => Promise.reject(new Error('Live data provider is not implemented yet'));

export const liveProvider: FootballProvider = {
  getMatches: notReady,
  getMatch: notReady,
  getMatchEvents: notReady,
  getMatchInfo: notReady,
  getMatchStats: notReady,
  getHighlights: notReady,
  getStreams: notReady,
};
