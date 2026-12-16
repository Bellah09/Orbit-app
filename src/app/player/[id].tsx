import { DetailShell, PlaceholderPanel } from '@/components/DetailShell';

export default function PlayerScreen() {
  return (
    <DetailShell
      title="Dario Vance"
      subtitle="Atlas FC · Forward · #9"
      tabs={['Details', 'Matches', 'Stats', 'Career']}
      render={(tab) => <PlaceholderPanel name={tab} />}
    />
  );
}
