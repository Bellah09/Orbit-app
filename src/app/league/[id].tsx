import { DetailShell, PlaceholderPanel } from '@/components/DetailShell';

export default function LeagueScreen() {
  return (
    <DetailShell
      title="Premier Division"
      subtitle="England · Season 2026/27"
      tabs={['Details', 'Matches', 'Standings', 'Stats']}
      render={(tab) => <PlaceholderPanel name={tab} />}
    />
  );
}
