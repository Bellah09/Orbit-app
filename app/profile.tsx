import { useRouter } from 'expo-router';
import { SimplePage } from '@/src/components/SimplePage';
import { Button } from '@/src/components/ui/Button';

export default function ProfileScreen() {
  const router = useRouter();
  return (
    <SimplePage title="PROFILE" note="Profile, followed teams, and settings go here. Signed-out users see the buttons below.">
      <Button label="Log in" onPress={() => router.push('/login')} />
      <Button label="Create account" variant="outline" onPress={() => router.push('/signup')} />
    </SimplePage>
  );
}
