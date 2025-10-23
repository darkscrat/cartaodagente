import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
      </main>
    </div>
  );
}