import { useRouter } from 'expo-router';
import { SimplePage } from '@/components/SimplePage';
import { Button } from '@/components/ui/Button';

export default function LoginScreen() {
  const router = useRouter();
  return (
    <SimplePage title="WELCOME BACK" note="Clerk sign-in goes here (email, Google, Apple).">
      <Button label="Create account" variant="outline" onPress={() => router.push('/signup')} />
    </SimplePage>
  );
}
