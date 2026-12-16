import { useQuery } from '@tanstack/react-query';
import { provider } from '@/data';

export const useMatches = (dateKey: string) =>
  useQuery({ queryKey: ['matches', dateKey], queryFn: () => provider.getMatches(dateKey) });

export const useMatch = (id: string) =>
  useQuery({ queryKey: ['match', id], queryFn: () => provider.getMatch(id), enabled: !!id });

export const useMatchEvents = (id: string) =>
  useQuery({ queryKey: ['match', id, 'events'], queryFn: () => provider.getMatchEvents(id), enabled: !!id });

export const useMatchInfo = (id: string) =>
  useQuery({ queryKey: ['match', id, 'info'], queryFn: () => provider.getMatchInfo(id), enabled: !!id });

export const useMatchStats = (id: string) =>
  useQuery({ queryKey: ['match', id, 'stats'], queryFn: () => provider.getMatchStats(id), enabled: !!id });

export const useHighlights = () => useQuery({ queryKey: ['highlights'], queryFn: () => provider.getHighlights() });

export const useStreams = () => useQuery({ queryKey: ['streams'], queryFn: () => provider.getStreams() });
