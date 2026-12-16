import { AppProviders } from '@/app/providers/AppProviders';
import { HomePage } from '@/pages/HomePage';

export function App() {
  return (
    <AppProviders>
      <HomePage />
    </AppProviders>
  );
}
