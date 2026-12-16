import { teamColors } from '@/theme/tokens';
import { dayDiff } from './dates';
import { FootballProvider } from './provider';
import { Highlight, Match, MatchEvent, MatchInfo, Stream, StatRow, Team } from './types';

const T = (id: string, name: string, color: string): Team => ({ id, name, color });
const atlas = T('atlas', 'Atlas FC', teamColors.blue);
const meridian = T('meridian', 'Meridian', teamColors.amber);
const harbor = T('harbor', 'Harbor', teamColors.red);
const northgate = T('northgate', 'Northgate', teamColors.purple);
const alba = T('alba', 'Alba CF', teamColors.amber);
const montes = T('montes', 'Montes', teamColors.blue);
const playa = T('playa', 'Playa', teamColors.purple);
const sierra = T('sierra', 'Sierra', teamColors.red);
const porto = T('porto', 'Porto Vivo', teamColors.blue);
const verde = T('verde', 'Verde', teamColors.amber);
const rovers = T('rovers', 'Rovers', teamColors.blue);
const sol = T('sol', 'Sol', teamColors.red);
const costa = T('costa', 'Costa', teamColors.purple);
const valley = T('valley', 'Valley City', teamColors.amber);

type Fixture = Match & { day: number };

const ENG = { country: 'England', leagueId: 'premier', leagueName: 'Premier Division' };
const ESP = { country: 'Spain', leagueId: 'primera', leagueName: 'First Division' };
const BRA = { country: 'Brazil', leagueId: 'serie-a', leagueName: 'Série A' };

// All names and scores are sample data.
const fixtures: Fixture[] = [
  { id: 'm1', day: 0, ...ENG, home: atlas, away: meridian, homeScore: 2, awayScore: 1, status: 'live', minute: 63, kickoff: '19:00', featured: true },
  { id: 'm2', day: 0, ...ENG, home: harbor, away: northgate, homeScore: null, awayScore: null, status: 'scheduled', kickoff: '19:45', featured: true },
  { id: 'm3', day: 0, ...ESP, home: alba, away: montes, homeScore: 1, awayScore: 1, status: 'live', minute: 71, kickoff: '18:30' },
  { id: 'm4', day: 0, ...ESP, home: playa, away: sierra, homeScore: 0, awayScore: 2, status: 'finished', kickoff: '16:00' },
  { id: 'm5', day: 0, ...BRA, home: porto, away: verde, homeScore: null, awayScore: null, status: 'scheduled', kickoff: '21:30', featured: true },
  { id: 'm6', day: -1, ...ENG, home: rovers, away: sol, homeScore: 2, awayScore: 0, status: 'finished', kickoff: '19:45' },
  { id: 'm7', day: -1, ...ENG, home: northgate, away: valley, homeScore: 2, awayScore: 2, status: 'finished', kickoff: '20:00' },
  { id: 'm8', day: 1, ...ENG, home: costa, away: sol, homeScore: null, awayScore: null, status: 'scheduled', kickoff: '19:45' },
];

const highlights: Highlight[] = [
  { id: 'h1', title: 'Atlas FC 3–0 Harbor: all the goals', subtitle: 'England · 2h ago' },
  { id: 'h2', title: 'Meridian vs Northgate: match recap', subtitle: 'England · 5h ago' },
  { id: 'h3', title: 'Costa 0–2 Sol: best moments', subtitle: 'England · Yesterday' },
];

const streams: Stream[] = [
  { id: 's1', matchId: 'm1', title: 'Atlas FC vs Meridian', meta: 'England · Official stream', live: true },
  { id: 's2', matchId: 'm2', title: 'Harbor vs Northgate', meta: '19:45 · Official stream', live: false },
  { id: 's3', matchId: 'm6', title: 'Rovers vs Sol', meta: 'Replay · Full match', live: false },
];

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const strip = ({ day, ...m }: Fixture): Match => m;

const ev = (
  minute: number,
  side: 'home' | 'away',
  kind: 'goal' | 'yellow' | 'red' | 'sub' | 'foul',
  main: string,
  secondary?: string,
  score?: string,
): MatchEvent => ({ type: 'event', minute, side, kind, main, secondary, score });

// Sample timeline for match m1 (latest first). Home events: minute at the start. Away events: minute at the end.
const m1Events: MatchEvent[] = [
  ev(63, 'home', 'foul', 'L. Obi', 'Foul'),
  ev(61, 'away', 'yellow', 'R. Kane', 'Foul'),
  ev(58, 'home', 'goal', 'D. Vance', 'K. Adu', '2 - 1'),
  ev(52, 'away', 'foul', 'R. Kane', 'Foul'),
  { type: 'ht', label: 'HT 1 - 1' },
  { type: 'added', label: 'Additional time 1 min' },
  ev(41, 'away', 'sub', 'M. Cruz', 'P. Dane'),
  ev(34, 'away', 'goal', 'A. Silva', 'S. Mora', '1 - 1'),
  ev(27, 'away', 'yellow', 'T. Reyes', 'Foul'),
  ev(20, 'home', 'foul', 'L. Obi', 'Foul'),
  ev(12, 'home', 'goal', 'D. Vance', 'K. Adu', '1 - 0'),
  ev(8, 'away', 'foul', 'T. Reyes', 'Foul'),
];

const m1Info: MatchInfo = {
  competition: 'Premier Division',
  matchday: '14',
  kickoff: 'Today · 19:00',
  stadium: 'Atlas Park',
  city: 'Northport',
  country: 'England',
  referee: 'M. Hale',
  attendance: '38,420',
};

const m1Stats: StatRow[] = [
  { label: 'Possession', home: '54%', away: '46%', homeShare: 54 },
  { label: 'Shots', home: '14', away: '9', homeShare: 61 },
  { label: 'Shots on target', home: '6', away: '3', homeShare: 67 },
  { label: 'Corners', home: '7', away: '4', homeShare: 64 },
  { label: 'Fouls', home: '11', away: '13', homeShare: 46 },
  { label: 'Yellow cards', home: '1', away: '2', homeShare: 33 },
  { label: 'Red cards', home: '0', away: '0', homeShare: 50 },
  { label: 'Offsides', home: '2', away: '3', homeShare: 40 },
  { label: 'Pass accuracy', home: '86%', away: '81%', homeShare: 51 },
];

export const mockProvider: FootballProvider = {
  async getMatches(dateKey) {
    await wait(250);
    const diff = dayDiff(dateKey);
    return fixtures.filter((x) => x.day === diff).map(strip);
  },
  async getMatch(id) {
    await wait(150);
    const found = fixtures.find((x) => x.id === id);
    return found ? strip(found) : null;
  },
  async getHighlights() {
    await wait(200);
    return highlights;
  },
  async getStreams() {
    await wait(200);
    return streams;
  },
  async getMatchEvents(id) {
    await wait(150);
    return id === 'm1' ? m1Events : [];
  },
  async getMatchInfo(id) {
    await wait(150);
    if (id === 'm1') return m1Info;
    const found = fixtures.find((x) => x.id === id);
    if (!found) return null;
    return {
      competition: found.leagueName,
      matchday: '—',
      kickoff: found.kickoff,
      stadium: '—',
      city: '—',
      country: found.country,
      referee: '—',
      attendance: '—',
    };
  },
  async getMatchStats(id) {
    await wait(150);
    return id === 'm1' ? m1Stats : [];
  },
};
