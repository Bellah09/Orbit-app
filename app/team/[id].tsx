import { DetailShell, PlaceholderPanel } from '@/src/components/DetailShell';

export default function TeamScreen() {
  return (
    <DetailShell
      title="Atlas FC"
      subtitle="England · Premier Division"
      tabs={['Details', 'Matches', 'Standings', 'Squad', 'Stats']}
      render={(tab) => <PlaceholderPanel name={tab} />}
    />
  );
}
