export type Team = { id: string; name: string; color: string };

export type MatchStatus = 'live' | 'scheduled' | 'finished';

export type Match = {
  id: string;
  country: string;
  leagueId: string;
  leagueName: string;
  home: Team;
  away: Team;
  homeScore: number | null;
  awayScore: number | null;
  status: MatchStatus;
  minute?: number;
  kickoff: string; // 'HH:mm'
  featured?: boolean;
};

export type Highlight = { id: string; title: string; subtitle: string };
export type Stream = { id: string; matchId: string; title: string; meta: string; live: boolean };

export type MatchEvent =
  | {
      type: 'event';
      minute: number;
      side: 'home' | 'away';
      kind: 'goal' | 'yellow' | 'red' | 'sub' | 'foul';
      main: string;
      secondary?: string;
      score?: string; // running score on goal rows, e.g. '2 - 1'
    }
  | { type: 'ht'; label: string }
  | { type: 'added'; label: string };

export type MatchInfo = {
  competition: string;
  matchday: string;
  kickoff: string;
  stadium: string;
  city: string;
  country: string;
  referee: string;
  attendance: string;
};

export type StatRow = { label: string; home: string; away: string; homeShare: number };
