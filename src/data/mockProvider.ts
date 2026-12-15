import { teamColors } from '@/src/theme/tokens';
import { dayDiff } from './dates';
import { FootballProvider } from './provider';
import { Highlight, Match, Stream, Team } from './types';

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
};
