import { Highlight, Match, MatchEvent, MatchInfo, Stream, StatRow } from './types';

// Every data source (mock, API-Football, a backup provider) implements this.
// Screens never talk to a provider directly; they use hooks that call this interface.
export interface FootballProvider {
  getMatches(dateKey: string): Promise<Match[]>; // dateKey = 'YYYY-MM-DD'
  getMatch(id: string): Promise<Match | null>;
  getMatchEvents(id: string): Promise<MatchEvent[]>; // latest first
  getMatchInfo(id: string): Promise<MatchInfo | null>;
  getMatchStats(id: string): Promise<StatRow[]>;
  getHighlights(): Promise<Highlight[]>;
  getStreams(): Promise<Stream[]>;
}
