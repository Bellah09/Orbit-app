import { useQuery } from '@tanstack/react-query';
import { provider } from '@/src/data';

export const useMatches = (dateKey: string) =>
  useQuery({ queryKey: ['matches', dateKey], queryFn: () => provider.getMatches(dateKey) });

export const useMatch = (id: string) =>
  useQuery({ queryKey: ['match', id], queryFn: () => provider.getMatch(id), enabled: !!id });

export const useHighlights = () => useQuery({ queryKey: ['highlights'], queryFn: () => provider.getHighlights() });

export const useStreams = () => useQuery({ queryKey: ['streams'], queryFn: () => provider.getStreams() });
