import './app.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HomePage } from './page/homePage';
import { Header } from './components/header';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="bg-white">
        <Header />
        <main className="pb-24">
          <HomePage />
        </main>
      </div>
    </QueryClientProvider>
  );
}
