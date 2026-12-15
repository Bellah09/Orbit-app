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
