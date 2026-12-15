import { useRouter } from 'expo-router';
import { SimplePage } from '@/src/components/SimplePage';
import { Button } from '@/src/components/ui/Button';

export default function LoginScreen() {
  const router = useRouter();
  return (
    <SimplePage title="WELCOME BACK" note="Clerk sign-in goes here (email, Google, Apple).">
      <Button label="Create account" variant="outline" onPress={() => router.push('/signup')} />
    </SimplePage>
  );
}
